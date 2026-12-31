// Tells Bing, Yandex and the other IndexNow search engines which pages changed. Google does not take part.
// The key is public by design: it only proves that whoever sends the notice can also edit the site.
//   node scripts/indexnow.mjs changed   before publishing, lists pages whose words differ from the live site
//   node scripts/indexnow.mjs send      after publishing, sends the addresses read from standard input
import { readFileSync } from 'node:fs';

const key = 'd4351e83e135d11a44d2c590ed00fbdb';
const site = process.env.INDEXNOW_SITE || 'https://htsaudiology.com';
const endpoint = process.env.INDEXNOW_ENDPOINT || 'https://api.indexnow.org/indexnow';
const addresses = xml => [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);

/** The words a search engine reads: title, description and visible text. Ignores file names that change on every build. */
export function words(html) {
  const pick = pattern => (html.match(pattern) || [])[1] || '';
  const body = html.replace(/^[\s\S]*?<body/, '<body').replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/g, ' ').replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]*>/g, ' ');
  return [pick(/<title>([\s\S]*?)<\/title>/), pick(/<meta name="description" content="([^"]*)"/), body].join('\n').replace(/\s+/g, ' ').trim();
}

async function live(url) {
  const response = await fetch(`${url}?check=${Date.now()}`, { signal: AbortSignal.timeout(15000) });
  if (response.status === 404) return '';
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  return response.text();
}

async function changed() {
  const next = addresses(readFileSync('out/sitemap.xml', 'utf8'));
  const gone = addresses(await live(`${site}/sitemap.xml`)).filter(url => !next.includes(url));
  const same = await Promise.all(next.map(async url => words(await live(url)) === words(readFileSync(`out${new URL(url).pathname}index.html`, 'utf8'))));
  return [...next.filter((_, index) => !same[index]), ...gone];
}

async function send(urlList) {
  if (!urlList.length) return console.log('No page changed, so there is nothing to announce.');
  const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList }), signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error(`IndexNow answered ${response.status}`);
  console.log(`Announced ${urlList.length} pages (${response.status}).`);
}

if (process.argv[2] === 'changed') console.log((await changed()).join('\n'));
if (process.argv[2] === 'send') await send(readFileSync(0, 'utf8').split('\n').map(line => line.trim()).filter(Boolean));
