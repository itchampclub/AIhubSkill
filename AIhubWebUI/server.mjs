import { createServer } from 'node:http';
import { constants, createReadStream, createWriteStream } from 'node:fs';
import { mkdir, open, readFile, rm } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { pipeline } from 'node:stream/promises';
import Busboy from 'busboy';
import { instruments, languages, melodies, palettes, previewsRoot, providers, root, skills } from './catalog.mjs';
import { cancelJob, enqueue, getJob, initializeJobs, jobsDir, listJobs, newJobId, shutdownJobs, validateJob, videoFile } from './jobs.mjs';
import { checkTools, publicSettings, readSettings, saveSettings, settingError } from './settings.mjs';
import { checkProvider } from './providers.mjs';

const port = Number(process.env.PORT || 8787);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT ต้องอยู่ระหว่าง 1–65535');
const hosts = new Set([`127.0.0.1:${port}`, `localhost:${port}`]);
if (port === 80) for (const host of ['127.0.0.1', 'localhost']) hosts.add(host);
const maxUpload = 40 * 1024 * 1024;
const allowed = new Set(['.png', '.jpg', '.jpeg', '.webp', '.mid', '.midi', '.mp3', '.wav', '.m4a', '.flac', '.mp4', '.webm', '.mov']);
const images = new Set(['.png', '.jpg', '.jpeg', '.webp']);
const assets = new Map(await Promise.all([
  ['/', 'index.html', 'text/html; charset=utf-8'],
  ['/app.js', 'app.js', 'text/javascript; charset=utf-8'],
  ['/styles.css', 'styles.css', 'text/css; charset=utf-8'],
].map(async ([url, file, mime]) => [url, { mime, data: await readFile(join(root, 'public', file)) }])));

function json(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(body));
}

function parseJson(content) {
  try {
    const data = JSON.parse(content);
    if (!data || Array.isArray(data) || typeof data !== 'object') throw new Error();
    return data;
  } catch {
    throw settingError('ข้อมูลคำขอไม่ถูกต้อง');
  }
}

async function jsonBody(req) {
  if (!req.headers['content-type']?.startsWith('application/json')) throw settingError('ต้องส่งข้อมูล JSON');
  let length = 0;
  const chunks = [];
  for await (const chunk of req.iterator({ destroyOnReturn: false })) {
    length += chunk.length;
    if (length > 24 * 1024) throw settingError('ข้อมูลใหญ่เกินกำหนด');
    chunks.push(chunk);
  }
  return parseJson(Buffer.concat(chunks).toString('utf8'));
}

async function uploadJob(req, dir) {
  if (!req.headers['content-type']?.startsWith('multipart/form-data;')) throw settingError('คำขอสร้างคลิปมีรูปแบบไม่ถูกต้อง');
  if (Number(req.headers['content-length']) > 4 * maxUpload + 64 * 1024) throw settingError('ไฟล์รวมใหญ่เกินกำหนด');
  let parser;
  try {
    parser = Busboy({ headers: req.headers, defParamCharset: 'utf8',
      limits: { files: 4, fields: 1, parts: 7, fileSize: maxUpload + 1, fieldSize: 40 * 1024 } });
  } catch {
    throw settingError('อ่านไฟล์แนบไม่ได้');
  }
  let spec;
  let error;
  const files = [];
  const writes = [];
  const reject = (message) => { error ||= settingError(message); };
  parser.on('field', (field, value, info) => {
    if (field !== 'job' || info.valueTruncated) reject('ตัวเลือกงานมีรูปแบบไม่ถูกต้อง');
    else spec = value;
  });
  parser.on('file', (field, stream, { filename }) => {
    const ext = extname(filename || '').toLowerCase();
    if (field !== 'media' || !allowed.has(ext)) {
      reject('ชนิดไฟล์แนบไม่รองรับ');
      stream.resume();
      return;
    }
    const localName = `input-${files.length + 1}${ext}`;
    const file = { localName, image: images.has(ext), midi: ext === '.mid' || ext === '.midi' };
    files.push(file);
    stream.on('limit', () => { reject('ไฟล์แต่ละไฟล์ต้องไม่เกิน 40 MB'); });
    writes.push(pipeline(stream, createWriteStream(join(dir, localName), { mode: 0o600, flags: 'wx' })).catch(() => {
      reject('บันทึกไฟล์แนบไม่ได้');
    }));
  });
  parser.on('filesLimit', () => reject('แนบไฟล์ได้สูงสุด 4 ไฟล์'));
  parser.on('fieldsLimit', () => reject('ตัวเลือกงานมีรูปแบบไม่ถูกต้อง'));
  parser.on('partsLimit', () => reject('จำนวนไฟล์แนบเกินกำหนด'));
  try {
    await pipeline(req, parser);
  } catch {
    reject('รับไฟล์แนบไม่สำเร็จ');
  }
  await Promise.all(writes);
  if (error) throw error;
  for (const file of files) {
    if (!file.midi) continue;
    const handle = await open(join(dir, file.localName), 'r');
    try {
      const header = Buffer.alloc(4);
      await handle.read(header, 0, 4, 0);
      if (header.toString('ascii') !== 'MThd') throw settingError('ไฟล์ MIDI เปิดไม่ได้');
    } finally {
      await handle.close();
    }
  }
  return { spec: parseJson(spec), files };
}

async function sendVideo(req, res, url, job) {
  if (job.status !== 'done') return json(res, 404, { error: 'คลิปยังไม่พร้อม' });
  const file = await videoFile(job.id).catch(() => null);
  if (!file) return json(res, 404, { error: 'ไม่พบไฟล์วิดีโอ' });
  let start = 0;
  let end = file.size - 1;
  const headers = { 'Content-Type': 'video/mp4', 'Accept-Ranges': 'bytes' };
  if (url.searchParams.get('download') === '1') headers['Content-Disposition'] = `attachment; filename="${job.skill}.mp4"`;
  const range = req.headers.range;
  if (range) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(range);
    if (match) {
      start = match[1] ? Number(match[1]) : Math.max(0, file.size - Number(match[2]));
      end = match[1] && match[2] ? Math.min(end, Number(match[2])) : end;
    }
    if (!match || !Number.isSafeInteger(start) || start < 0 || start >= file.size || end < start) {
      res.writeHead(416, { 'Content-Range': `bytes */${file.size}` });
      res.end();
      return;
    }
    headers['Content-Range'] = `bytes ${start}-${end}/${file.size}`;
  }
  headers['Content-Length'] = end - start + 1;
  res.writeHead(range ? 206 : 200, headers);
  if (req.method === 'HEAD') res.end();
  else await pipeline(createReadStream(file.path, { start, end }), res);
}

await initializeJobs();
const server = createServer(async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Content-Security-Policy', "default-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'");
  const host = req.headers.host;
  if (!hosts.has(host)) return json(res, 403, { error: 'เปิดจาก localhost เท่านั้น' });
  if (req.method === 'POST' && (req.headers.origin !== `http://${host}` || req.headers['x-aihub'] !== '1')) {
    return json(res, 403, { error: 'คำขอต้องมาจากหน้า AIhubWebUI' });
  }
  try {
    const url = new URL(req.url, `http://${host}`);
    const { pathname } = url;
    if (req.method === 'GET' && assets.has(pathname)) {
      const { mime, data } = assets.get(pathname);
      res.writeHead(200, { 'Content-Type': mime });
      res.end(data);
    } else if (req.method === 'GET' && pathname === '/api/catalog') {
      json(res, 200, { skills, providers, melodies, palettes, instruments, languages });
    } else if (req.method === 'GET' && /^\/previews\/([a-z0-9-]+)\.jpg$/.test(pathname)) {
      const id = pathname.slice('/previews/'.length, -'.jpg'.length);
      const img = await readFile(join(previewsRoot, `${id}.jpg`)).catch(() => null);
      if (!img) return json(res, 404, { error: 'Preview not found' });
      res.writeHead(200, { 'Content-Type': 'image/jpeg', 'Cache-Control': 'public, max-age=3600' });
      res.end(img);
    } else if (req.method === 'GET' && pathname === '/api/settings') {
      json(res, 200, publicSettings(await readSettings()));
    } else if (req.method === 'POST' && pathname === '/api/settings') {
      json(res, 200, await saveSettings(await jsonBody(req)));
    } else if (req.method === 'GET' && pathname === '/api/tools') {
      json(res, 200, await checkTools(await readSettings()));
    } else if (req.method === 'POST' && pathname === '/api/providers/check') {
      const { provider, route } = await jsonBody(req);
      if (typeof provider !== 'string' || !Object.hasOwn(providers, provider)) throw settingError('เลือกผู้ช่วย AI ที่ต้องการทดสอบ');
      if (route !== undefined && route !== 'cli') throw settingError('วิธีทดสอบไม่ถูกต้อง');
      json(res, 200, await checkProvider(provider, route));
    } else if (req.method === 'GET' && pathname === '/api/jobs') {
      json(res, 200, listJobs());
    } else if (req.method === 'POST' && pathname === '/api/jobs') {
      const id = newJobId();
      const dir = join(jobsDir, id);
      const work = join(dir, 'work');
      await mkdir(work, { recursive: true, mode: 0o700 });
      try {
        const { spec, files } = await uploadJob(req, work);
        const options = validateJob(spec, files, await readSettings());
        json(res, 202, await enqueue(id, options));
      } catch (error) {
        await rm(dir, { recursive: true, force: true });
        throw error;
      }
    } else {
      const match = /^\/api\/jobs\/([a-f0-9-]+)\/(video|cancel|log)$/.exec(pathname);
      const job = match && getJob(match[1]);
      if (!job) return json(res, 404, { error: 'ไม่พบหน้านี้' });
      const action = match[2];
      if (action === 'video' && ['GET', 'HEAD'].includes(req.method)) {
        await sendVideo(req, res, url, job);
      } else if (action === 'cancel' && req.method === 'POST') {
        if (await cancelJob(job)) json(res, 200, job);
        else json(res, 409, { error: 'งานนี้จบแล้ว' });
      } else if (action === 'log' && req.method === 'GET') {
        const logPath = join(jobsDir, job.id, 'log.txt');
        const handle = await open(logPath, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK).catch(() => null);
        if (!handle) return json(res, 200, { log: '' });
        try {
          const stat = await handle.stat();
          if (!stat.isFile() || stat.size > 64 * 1024 || stat.nlink !== 1) return json(res, 200, { log: '' });
          const log = await handle.readFile({ encoding: 'utf8' });
          json(res, 200, { log: log.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g, '').slice(-16000) });
        } finally {
          await handle.close();
        }
      } else {
        json(res, 405, { error: 'วิธีเรียกไม่ถูกต้อง' });
      }
    }
  } catch (error) {
    if (!res.headersSent && !res.destroyed) {
      if (!error.status) console.error(error.message);
      json(res, error.status || 500, { error: error.status ? error.message : 'เว็บทำรายการไม่สำเร็จ' });
    }
  }
});

server.listen(port, '127.0.0.1', () => {
  console.log(`AIhubWebUI เปิดที่ http://127.0.0.1:${port}`);
});
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () => { shutdownJobs(); server.close(); });
}
