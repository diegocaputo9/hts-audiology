// Next builds every page with <html lang="en">. Mark the finished Spanish pages as Spanish, so search
// engines and screen readers know before any script runs. Runs at the end of `npm run build`.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const pages = readdirSync('out/es', { recursive: true }).filter(name => name.endsWith('.html')).map(name => `out/es/${name}`);
let done = 0;
for (const page of [...pages, ...['out/es.html'].filter(name => { try { readFileSync(name); return true; } catch { return false; } })]) {
  const html = readFileSync(page, 'utf8');
  if (!html.includes('<html lang="en"')) throw new Error(`No language mark found in ${page}`);
  writeFileSync(page, html.replace('<html lang="en"', '<html lang="es"'));
  done += 1;
}
if (!done) throw new Error('No Spanish pages were built');
console.log(`Marked ${done} Spanish pages.`);
