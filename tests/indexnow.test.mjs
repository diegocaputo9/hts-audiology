import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { words } from '../scripts/indexnow.mjs';

const page = (text, file, description = 'About') => `<html><head><title>Clinic</title><meta name="description" content="${description}"/></head><body><p class="a">${text}</p><script src="${file}"></script></body></html>`;
test('new build file names do not count as a changed page', () => assert.equal(words(page('Hours', 'a1.js')), words(page('Hours', 'b2.js'))));
test('new wording or a new description counts as a changed page', () => {
  assert.notEqual(words(page('Hours', 'a.js')), words(page('New hours', 'a.js')));
  assert.notEqual(words(page('Hours', 'a.js')), words(page('Hours', 'a.js', 'New')));
});
test('the key file on the site matches the key that is sent', () => {
  const key = readFileSync('scripts/indexnow.mjs', 'utf8').match(/const key = '([0-9a-f]{32})'/)[1];
  assert.equal(readFileSync(`public/${key}.txt`, 'utf8'), key);
});
