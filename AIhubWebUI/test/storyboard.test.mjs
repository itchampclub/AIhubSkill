import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createStoryboard, geminiContent, validateStoryboard } from '../gemini-storyboard.mjs';

const scene = { heading: 'เสียง', caption: 'คลื่นเสียงเคลื่อนผ่านอากาศ', visual: 'wave' };
const story = { title: 'รู้จักคลื่นเสียง', scenes: [scene, scene, scene] };

test('storyboards accept bounded text and registered visuals only', () => {
  assert.deepEqual(validateStoryboard(JSON.stringify(story)), story);
  assert.throws(() => validateStoryboard({ ...story, scenes: [] }));
  assert.throws(() => validateStoryboard({ ...story, title: 'เวลา 00:02' }));
  assert.throws(() => validateStoryboard({ ...story, title: 'a'.repeat(100) }));
  assert.throws(() => validateStoryboard({ ...story, scenes: [scene, scene, { ...scene, visual: 'script' }] }));
  assert.deepEqual(validateStoryboard({ ...story, command: 'ignored' }), story);
});

test('Gemini response is parsed as storyboard data and credentials remain in request headers', async (t) => {
  const key = 'mock-header-key';
  const fetch = t.mock.method(globalThis, 'fetch', async (url, request) => {
    assert.equal(new URL(url).hostname, 'generativelanguage.googleapis.com');
    assert.equal(request.headers['x-goog-api-key'], key);
    assert.ok(!request.body.includes(key));
    assert.equal(request.redirect, 'error');
    const body = JSON.parse(request.body);
    assert.equal(body.generationConfig.responseMimeType, 'application/json');
    return Response.json({ candidates: [{ content: { parts: [{ text: JSON.stringify(story) }] } }] });
  });
  assert.deepEqual(await createStoryboard({
    key, skill: { name: 'เสียง', description: 'อธิบายเสียง' }, brief: 'เล่าเรื่องเสียง', seconds: 12,
  }), story);
  await assert.rejects(geminiContent({ key, model: 'gemini-../not-a-model', prompt: 'data' }));
  assert.equal(fetch.mock.callCount(), 1);
});
