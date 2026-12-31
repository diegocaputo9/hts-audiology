// Connects the website to the clinic's Google reviews. Run once, or again if Google access is ever removed:
//   node scripts/connect-google.mjs "/path/to/client_secret.json"
// It opens Google's sign in page, then stores the access straight in this repository's private GitHub secrets.
// The keys are never printed or written to a file. The website uses them only to read the rating and count.
import { createServer } from 'node:http';
import { createHash, randomBytes } from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const say = text => console.log(text);
const stop = text => { console.error(text); process.exit(1); };
const key = JSON.parse(readFileSync(process.argv[2] || stop('Add the path of the file downloaded from Google Cloud.'), 'utf8')).installed || stop('This is not a desktop app key.');

async function google(step, url, options) {
  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(20000) });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) stop(`${step} answered ${response.status}: ${body.error?.status || body.error || 'no details'}`);
  return body;
}

const state = randomBytes(24).toString('base64url'), verifier = randomBytes(48).toString('base64url');
const server = createServer();
await new Promise(done => server.listen(0, '127.0.0.1', done));
const redirect = `http://127.0.0.1:${server.address().port}`;
const code = await new Promise(done => {
  server.on('request', (request, response) => {
    const query = new URL(request.url, redirect).searchParams;
    if (query.get('state') !== state) return response.writeHead(404).end();
    response.writeHead(200, { 'content-type': 'text/plain; charset=utf-8' }).end(query.get('code') ? 'Connected. You can close this tab.' : 'Google access was not allowed. You can close this tab.');
    done(query.get('code'));
  });
  const page = 'https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({ client_id: key.client_id, redirect_uri: redirect, response_type: 'code', scope: 'https://www.googleapis.com/auth/business.manage', access_type: 'offline', prompt: 'consent', state, code_challenge: createHash('sha256').update(verifier).digest('base64url'), code_challenge_method: 'S256' });
  spawnSync('open', ['-a', 'Google Chrome', page]);
  say('Waiting for you to sign in and allow access in Chrome.');
  setTimeout(() => stop('No answer after 9 minutes. Run this again when you are ready.'), 9 * 60000).unref();
});
server.close();
server.closeAllConnections();
if (!code) stop('Google access was not allowed. Nothing was changed.');

const token = await google('Google sign in', 'https://oauth2.googleapis.com/token', { method: 'POST', body: new URLSearchParams({ client_id: key.client_id, client_secret: key.client_secret, code, code_verifier: verifier, redirect_uri: redirect, grant_type: 'authorization_code' }) });
if (!token.refresh_token) stop('Google did not send lasting access. Nothing was changed.');
const headers = { Authorization: `Bearer ${token.access_token}` };

const { accounts = [] } = await google('Account list', 'https://mybusinessaccountmanagement.googleapis.com/v1/accounts', { headers });
let place;
for (const account of accounts) {
  const { locations = [] } = await google('Listing', `https://mybusinessbusinessinformation.googleapis.com/v1/${account.name}/locations?readMask=name,title,websiteUri&pageSize=100`, { headers });
  const match = locations.find(item => /(^|[/.])htsaudiology\.com/.test(item.websiteUri || ''));
  if (match) { place = { title: match.title, path: `${account.name}/${match.name}` }; break; }
}
if (!place) stop('The clinic listing was not found in this Google account. Nothing was changed.');
const reviews = await google('Google reviews', `https://mybusiness.googleapis.com/v4/${place.path}/reviews?pageSize=1`, { headers });
say(`Found ${place.title}: ${reviews.averageRating} from ${reviews.totalReviewCount} reviews.`);

const secrets = { GOOGLE_CLIENT_ID: key.client_id, GOOGLE_CLIENT_SECRET: key.client_secret, GOOGLE_REFRESH_TOKEN: token.refresh_token, GOOGLE_LOCATION: place.path };
for (const [name, value] of Object.entries(secrets)) execFileSync('gh', ['secret', 'set', name], { input: value, stdio: ['pipe', 'ignore', 'inherit'] });
execFileSync('gh', ['variable', 'set', 'GOOGLE_RATING', '--body', 'on'], { stdio: 'ignore' });
say('Stored privately in GitHub. The weekly update is on.');
