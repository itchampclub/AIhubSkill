import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import references from '../photo-references.cjs';

test('reference titles recognize curated topics and reject URLs as file titles', () => {
  assert.equal(references.referenceTitle('อธิบาย AirTag'), 'Inside of Airtag - 1.jpg');
  assert.equal(references.referenceTitle('https://commons.wikimedia.org/wiki/File:HDD_and_SSD_20180314.jpg'),
    'HDD and SSD 20180314.jpg');
  assert.equal(references.referenceTitle('', 'http://127.0.0.1/admin.jpg'), '');
  assert.equal(references.referenceTitle('', 'File:diagram.svg'), '');
});

test('downloads a credited raster only from the verified Wikimedia hosts', async (t) => {
  const folder = await mkdtemp(join(tmpdir(), 'aihub-picture-'));
  t.after(() => rm(folder, { recursive: true, force: true }));
  let imageHost = 'upload.wikimedia.org';
  let license = 'CC BY 4.0';
  const image = Buffer.from([255, 216, 255, 0]);
  const fetch = t.mock.method(globalThis, 'fetch', async (url, init) => {
    assert.equal(init.redirect, 'error');
    if (url.hostname !== 'commons.wikimedia.org') {
      assert.equal(url.hostname, 'upload.wikimedia.org');
      return new Response(image);
    }
    return Response.json({ query: { pages: [{
      title: 'File:Known photo.jpg',
      imageinfo: [{ url: `https://${imageHost}/wikipedia/commons/photo.jpg`, mime: 'image/jpeg', size: 4,
        extmetadata: { Artist: { value: '<a>Photographer</a>' }, LicenseShortName: { value: license },
          LicenseUrl: { value: 'https://creativecommons.org/licenses/by/4.0/' } } }],
    }] } });
  });
  const photo = await references.resolvePhoto({ file: 'Known photo.jpg', folder });
  assert.equal(photo.author, 'Photographer');
  assert.equal(photo.license, 'CC BY 4.0');
  assert.deepEqual(await readFile(join(folder, photo.file)), image);
  imageHost = '127.0.0.1';
  assert.equal(await references.resolvePhoto({ file: 'Known photo.jpg', folder }), null);
  license = 'All rights reserved';
  assert.equal(await references.resolvePhoto({ file: 'Known photo.jpg', folder }), null);
  assert.equal(fetch.mock.callCount(), 4);
});
