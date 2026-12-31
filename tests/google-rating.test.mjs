import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { execFile } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const script = new URL('../scripts/google-rating.mjs', import.meta.url).pathname;

/** Runs the script against a stand in for Google. Nothing here reaches the real service. */
async function run({ reviews, status = 200, connected = true, args = [] }) {
  const server = createServer((request, response) => {
    const isToken = request.url === '/token';
    response.writeHead(isToken ? 200 : status, { 'content-type': 'application/json' });
    response.end(JSON.stringify(isToken ? { access_token: 'test-access' } : reviews ?? {}));
  });
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  const base = `http://127.0.0.1:${server.address().port}`;
  const file = join(mkdtempSync(join(tmpdir(), 'rating-')), 'env');
  writeFileSync(file, '');
  const keys = connected ? { GOOGLE_CLIENT_ID: 'id', GOOGLE_CLIENT_SECRET: 'test-secret', GOOGLE_REFRESH_TOKEN: 'test-refresh', GOOGLE_LOCATION: 'accounts/1/locations/2' } : {};
  const result = await new Promise(done => execFile(process.execPath, [decodeURIComponent(script), ...args], { env: { PATH: process.env.PATH, GITHUB_ENV: file, GOOGLE_TOKEN_URL: `${base}/token`, GOOGLE_API_URL: base, ...keys } }, (error, stdout, stderr) => done({ code: error?.code ?? 0, output: stdout + stderr })));
  server.close();
  return { ...result, env: readFileSync(file, 'utf8') };
}

test('passes the current rating, count and month to the build', async () => {
  const { code, env, output } = await run({ reviews: { averageRating: 4.96, totalReviewCount: 263 } });
  assert.equal(code, 0);
  assert.match(env, /^NEXT_PUBLIC_GOOGLE_RATING=5\.0\nNEXT_PUBLIC_GOOGLE_COUNT=263\nNEXT_PUBLIC_GOOGLE_AS_OF=[A-Z][a-z]+ \d{4}\n$/);
  assert.doesNotMatch(output, /test-(access|secret|refresh)/);
});
test('keeps the saved numbers when Google is not connected or refuses', async () => {
  for (const options of [{ connected: false }, { status: 403 }, { reviews: {} }]) {
    const { code, env } = await run(options);
    assert.equal(code, 0);
    assert.equal(env, '');
  }
});
test('the weekly check fails when Google cannot be read', async () => {
  const { code, env } = await run({ status: 403, args: ['--required'] });
  assert.equal(code, 1);
  assert.equal(env, '');
});
