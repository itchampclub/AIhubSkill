import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdir, mkdtemp, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { get } from 'node:http';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { delimiter, join } from 'node:path';
import { setTimeout } from 'node:timers/promises';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const serverPath = fileURLToPath(new URL('../server.mjs', import.meta.url));
const skillsPath = fileURLToPath(new URL('../../.agents/skills/', import.meta.url));
const newPresets = [
  'face-cue-rhythm-reel', 'chassis-road-lab-reel', 'changing-village-map-reel',
  'workshop-assembly-reel', 'wildlife-motion-cutaway-reel', 'behavior-box-story-reel',
  'terrain-folk-story-reel', 'travel-wallet-map-reel',
  'business-payback-reel', 'diagram-story-reel', 'medical-pixel-explainer-reel',
  'night-shift-cartoon-reel', 'ranking-podium-reel',
];

async function openPort() {
  const server = createServer();
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  const { port } = server.address();
  await new Promise((resolve) => server.close(resolve));
  return port;
}

async function waitFor(check) {
  let last;
  for (let i = 0; i < 120; i++) {
    try {
      last = await check();
      if (last) return last;
    } catch (error) {
      last = error;
    }
    await setTimeout(50);
  }
  assert.fail(`เงื่อนไขทดสอบหมดเวลา: ${last}`);
}

test('local UI, private settings, skill dispatch, cancellation and video ranges', async (t) => {
  const folder = await mkdtemp(join(tmpdir(), 'aihub-webui-test-'));
  const bin = join(folder, 'bin');
  await mkdir(bin);
  const port = await openPort();
  const base = `http://127.0.0.1:${port}`;
  const logPath = join(folder, 'test-log.json');
  const dataDir = join(folder, 'data');
  const fakeKey = 'unit-test-unpublished-gemini-value';
  const fakePython = join(bin, 'fake-python');
  const probe = JSON.stringify({
    format: { duration: '3.000', format_name: 'mov,mp4,m4a' },
    streams: [{ codec_type: 'video', codec_name: 'h264', width: 1080, height: 1920 }],
  });
  const shell = '#!/bin/sh\n';
  for (const name of ['ffmpeg', 'pango-view', 'fc-match']) await writeFile(join(bin, name), shell + 'exit 0\n', { mode: 0o700 });
  await writeFile(join(bin, 'ffprobe'), shell + `printf '%s\\n' '${probe}'\n`, { mode: 0o700 });
  const node = JSON.stringify(process.execPath);
  const data = `const fs = require('node:fs');\n`;
  await writeFile(fakePython, shell + `exec ${node} "$0.mjs" "$@"\n`, { mode: 0o700 });
  await writeFile(fakePython + '.mjs', `import fs from 'node:fs';
const args = process.argv.slice(2);
const file = args[args.indexOf('--output') + 1];
if (args.includes('--seed') && args[args.indexOf('--seed') + 1] === '99') {
  setInterval(() => {}, 500);
} else {
  fs.writeFileSync(${JSON.stringify(logPath)}, JSON.stringify({ args, hasGeminiKey: Boolean(process.env.GEMINI_API_KEY) }));
  fs.writeFileSync(file, Buffer.alloc(2048, 65));
}
`);
  for (const [provider, flag] of [['codex', 'workspace-write'], ['claude', 'acceptEdits'], ['gemini', 'auto_edit']]) {
    await writeFile(join(bin, provider), shell + `exec ${node} "$0.cjs" "$@"\n`, { mode: 0o700 });
    await writeFile(join(bin, provider + '.cjs'), data + `
let prompt = '';
if (process.argv.some((arg) => arg.includes('AIHUB_CONNECTION_OK'))) {
  console.log('AIHUB_CONNECTION_OK');
  process.exit(0);
}
process.stdin.setEncoding('utf8').on('data', (chunk) => { prompt += chunk; }).on('end', () => {
  if (!process.argv.includes('${flag}') || prompt.includes('${fakeKey}') ||
      !prompt.includes('result.mp4') || !fs.existsSync('skill/SKILL.md')) process.exit(9);
  if (prompt.includes('bundled night-shift-cartoon-reel')) require(process.cwd() + '/skill/node_modules/gsap');
  fs.writeFileSync('result.mp4', Buffer.alloc(2048, 65));
});
`);
  }
  const env = { ...process.env, PORT: String(port), AIHUB_DATA_DIR: dataDir, PATH: bin + delimiter + process.env.PATH };
  delete env.GEMINI_API_KEY;
  const child = spawn(process.execPath, [serverPath], { env, stdio: 'ignore' });
  t.after(async () => {
    if (child.exitCode === null && child.signalCode === null) {
      child.kill('SIGTERM');
      await new Promise((resolve) => child.once('exit', resolve));
    }
    await rm(folder, { recursive: true, force: true });
  });
  const post = (path, body, more = {}) => {
    const headers = { Origin: base, 'X-AIHub': '1', ...more };
    if (body && !(body instanceof FormData)) {
      headers['Content-Type'] = 'application/json';
      body = JSON.stringify(body);
    }
    return fetch(base + path, { method: 'POST', headers, body });
  };
  const queue = async (spec, file) => {
    const form = new FormData();
    form.append('job', JSON.stringify(spec));
    if (file) form.append('media', new Blob(['not midi']), file);
    const res = await post('/api/jobs', form);
    return [res.status, await res.json()];
  };
  const getJob = async (id) => (await (await fetch(base + '/api/jobs')).json()).find((job) => job.id === id);
  await waitFor(async () => (await fetch(base)).ok);
  const catalog = await (await fetch(base + '/api/catalog')).json();
  const bundled = [];
  for (const folder of await readdir(skillsPath, { withFileTypes: true })) {
    if (folder.isDirectory() && (await readdir(join(skillsPath, folder.name))).includes('SKILL.md')) bundled.push(folder.name);
  }
  assert.deepEqual(catalog.skills.map(({ id }) => id).sort(), bundled.sort());
  assert.deepEqual(Object.keys(catalog.languages).sort(), ['en', 'th']);
  assert.ok(catalog.skills.every((skill) => skill.nameEn && skill.descriptionEn));
  const previewRes = await fetch(base + '/previews/photo-compare-guide-reel.jpg');
  assert.equal(previewRes.status, 200);
  assert.equal(previewRes.headers.get('content-type'), 'image/jpeg');
  assert.equal((await fetch(base + '/previews/nonexistent-skill.jpg')).status, 404);
  for (const id of newPresets) {
    assert.equal(catalog.skills.find((skill) => skill.id === id)?.runner, 'agent');
  }
  assert.equal(catalog.skills.find((skill) => skill.id === 'thai-reference-reel')?.runner, 'guide');
  assert.equal((await queue({ skill: 'thai-reference-reel' }))[0], 400);
  assert.equal((await post('/api/settings', {}, { Origin: 'https://elsewhere.invalid' })).status, 403);
  const wrongHost = await new Promise((resolve, reject) => {
    get(base + '/api/settings', { headers: { Host: 'elsewhere.invalid' } }, (response) => {
      response.resume();
      resolve(response.statusCode);
    }).on('error', reject);
  });
  assert.equal(wrongHost, 403);
  const settings = await post('/api/settings', { geminiKey: fakeKey, python: fakePython, watermark: '@default' });
  assert.equal(settings.status, 200);
  assert.equal((await settings.json()).geminiKeyStored, true);
  assert.equal((await stat(join(dataDir, 'settings.json'))).mode & 0o777, 0o600);
  assert.equal((await (await fetch(base + '/api/settings')).text()).includes(fakeKey), false);
  assert.equal((await queue({ skill: 'missing' }))[0], 400);
  assert.equal((await queue({ skill: 'stardust-particle-image' }))[0], 400);
  assert.equal((await queue({ skill: 'orbit-melody-reel' }, 'broken.mid'))[0], 400);
  assert.equal((await queue({ skill: 'still-bird-puzzle-reel', seed: -1 }))[0], 400);
  const [valid, job] = await queue({ skill: 'still-bird-puzzle-reel', seed: 7, watermarkMode: 'custom', watermark: '@override' });
  assert.equal(valid, 202);
  await waitFor(async () => (await getJob(job.id)).status === 'done');
  const call = JSON.parse(await readFile(logPath, 'utf8'));
  assert.ok(call.args.includes('--handle=@override'));
  assert.equal(call.hasGeminiKey, false);
  const media = await fetch(`${base}/api/jobs/${job.id}/video`, { headers: { Range: 'bytes=0-31' } });
  assert.equal(media.status, 206);
  assert.equal(media.headers.get('content-range'), 'bytes 0-31/2048');
  assert.equal((await media.arrayBuffer()).byteLength, 32);
  for (const provider of ['codex', 'claude', 'gemini']) {
    const check = await post('/api/providers/check', { provider, route: 'cli' });
    assert.equal(check.status, 200);
    assert.deepEqual(await check.json(), { status: 'ready' });
    const [code, aiJob] = await queue({ skill: 'ascii-code-art-reel', prompt: 'Sample animation', language: 'en', provider, geminiRoute: 'cli' });
    assert.equal(code, 202);
    assert.equal(aiJob.language, 'en');
    await waitFor(async () => (await getJob(aiJob.id)).status === 'done');
  }
  for (const skill of newPresets) {
    const [status, job] = await queue({ skill, prompt: 'โจทย์ทดสอบ', provider: 'gemini', geminiRoute: 'auto' });
    assert.equal(status, 202);
    await waitFor(async () => (await getJob(job.id)).status === 'done');
  }
  const [code, active] = await queue({ skill: 'still-bird-puzzle-reel', seed: 99 });
  assert.equal(code, 202);
  await waitFor(async () => (await getJob(active.id)).status === 'running');
  const [queued, next] = await queue({ skill: 'still-bird-puzzle-reel' });
  assert.equal(queued, 202);
  assert.equal((await post(`/api/jobs/${next.id}/cancel`)).status, 200);
  assert.equal((await post(`/api/jobs/${active.id}/cancel`)).status, 200);
  await waitFor(async () => (await getJob(active.id)).status === 'canceled');
  assert.equal((await getJob(next.id)).status, 'canceled');
});
