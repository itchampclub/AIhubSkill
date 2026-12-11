'use strict';

const { mkdir, writeFile } = require('node:fs/promises');
const { join } = require('node:path');

const commons = 'https://commons.wikimedia.org';
const known = [
  [/air\s*tag|แอร์\s*แท็?ก/iu, 'Inside of Airtag - 1.jpg'],
  [/โมก้า|moka\b/iu, 'Moka Pot (55013301353).jpg'],
  [/(hdd|hard disk|ฮาร์ดดิสก์).*(ssd|เอสเอสดี)|(ssd|เอสเอสดี).*(hdd|hard disk|ฮาร์ดดิสก์)/iu, 'HDD and SSD 20180314.jpg'],
  [/เครื่องบดพริกไทย|pepper\s*(mill|grinder)/iu, 'Zassenhaus pepper mill - underside view - grinder (2019-08-06).jpg'],
  [/สว่านไร้สาย|cordless\s+drill/iu, 'CORDLESS DRILL.jpg'],
  [/สุราษฎร์ธานี|surat\s*thani/iu, 'Surat Thani City Pillar Shrine 1.jpg'],
];

function title(value) {
  if (typeof value !== 'string' || value.length > 200) return '';
  const file = value.trim().replace(/^File:/i, '').replaceAll('_', ' ');
  return /^[^:\/?#<>{}\x00-\x1f]+\.(?:jpe?g|png)$/iu.test(file) ? file : '';
}

function explicitReference(prompt) {
  const link = String(prompt || '').match(/https:\/\/commons\.wikimedia\.org\/wiki\/File:[^\s<>"']+/i)?.[0];
  if (!link) return '';
  try {
    return title(decodeURIComponent(new URL(link).pathname.split('/wiki/')[1]));
  } catch {
    return '';
  }
}

function referenceTitle(prompt, proposed = '') {
  return explicitReference(prompt) || known.find(([pattern]) => pattern.test(prompt))?.[1] || title(proposed);
}

function metadataText(value) {
  return String(value || '').replace(/<[^>]*>/g, '').replaceAll('&amp;', '&')
    .replace(/[\p{Cc}\p{Cf}]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, 110);
}

async function bounded(response, maxBytes) {
  if (!response.ok || !response.body || Number(response.headers.get('content-length')) > maxBytes) {
    throw new Error('Image source unavailable or exceeds its size limit');
  }
  let size = 0;
  const buffers = [];
  const reader = response.body.getReader();
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) throw new Error('Image source exceeds its size limit');
      buffers.push(Buffer.from(value));
    }
    return Buffer.concat(buffers);
  } finally {
    await reader.cancel().catch(() => {});
  }
}

function legalImageUrl(raw) {
  let url;
  try { url = new URL(raw); } catch { return null; }
  if (url.protocol !== 'https:' || url.username || url.password || url.port ||
      !['thumb.wikimedia.org', 'upload.wikimedia.org'].includes(url.hostname) ||
      !url.pathname.startsWith('/wikipedia/commons/')) return null;
  url.search = '';
  url.hash = '';
  return url;
}

async function resolvePhoto({ file, folder, signal }) {
  const name = title(file);
  if (!name) return null;
  const timeout = AbortSignal.timeout(9500);
  const request = { redirect: 'error', signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
    headers: { 'User-Agent': 'AIhubSkill/1.0 (https://github.com/itchampclub/AIhubSkill; credited photo fetch)' } };
  const api = new URL('/w/api.php', commons);
  api.search = new URLSearchParams({ action: 'query', titles: `File:${name}`, prop: 'imageinfo',
    iiprop: 'url|mime|size|extmetadata', iiurlwidth: '960', format: 'json', formatversion: '2' });
  try {
    const doc = JSON.parse(await bounded(await fetch(api, request), 512 * 1024));
    const page = doc.query?.pages?.[0];
    const info = page?.imageinfo?.[0];
    const data = info?.extmetadata;
    const license = metadataText(data?.LicenseShortName?.value);
    const licenseUrl = String(data?.LicenseUrl?.value || '').replace(/^http:/, 'https:');
    const author = metadataText(data?.Artist?.value);
    const attribution = /^CC (BY|BY-SA) ([1-4]\.0)$/.exec(license);
    const standard = attribution
      ? `https://creativecommons.org/licenses/${attribution[1].toLowerCase()}/${attribution[2]}`
      : license === 'CC0 1.0' || license === 'CC 0 1.0'
        ? 'https://creativecommons.org/publicdomain/zero/1.0'
        : '';
    if (!page?.title?.startsWith('File:') || !info || !['image/jpeg', 'image/png'].includes(info.mime) ||
        data?.Restrictions?.value || !author || author.toLowerCase() === 'unknown' ||
        !standard || licenseUrl.replace(/\/$/, '') !== standard) return null;

    const candidates = [legalImageUrl(info.thumburl), info.size <= 8_000_000 ? legalImageUrl(info.url) : null];
    let bytes;
    for (const image of candidates.filter(Boolean)) {
      try { bytes = await bounded(await fetch(image, request), 8_000_000); break; } catch {
        if (request.signal.aborted) return null;
      }
    }
    if (!bytes) return null;
    const isJpg = bytes.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]));
    const isPng = bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
    if (!isJpg && !isPng) return null;
    const filename = isJpg ? 'reference-photo.jpg' : 'reference-photo.png';
    const photo = { file: filename, title: metadataText(page.title.slice(5)), author, license, licenseUrl,
      source: `${commons}/wiki/${encodeURIComponent(page.title.replaceAll(' ', '_')).replace('File%3A', 'File:')}` };
    await mkdir(folder, { recursive: true });
    await writeFile(join(folder, filename), bytes);
    await writeFile(join(folder, 'reference-photo.json'), JSON.stringify(photo, null, 2));
    return photo;
  } catch {
    return null;
  }
}

module.exports = { referenceTitle, resolvePhoto };
