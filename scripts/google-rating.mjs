// Reads the clinic's Google rating and review count while the site is being built.
// The numbers go into the build only: Google's terms do not allow keeping them in this repository.
// Without the Google connection the build uses the saved numbers in src/lib/clinic.ts.
// `--required` stops with an error when Google cannot be read, so the weekly run can warn by email.
import { appendFileSync } from 'node:fs';

const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REFRESH_TOKEN, GOOGLE_LOCATION, GITHUB_ENV } = process.env;
const required = process.argv.includes('--required');
const tokenUrl = process.env.GOOGLE_TOKEN_URL || 'https://oauth2.googleapis.com/token';
const apiUrl = process.env.GOOGLE_API_URL || 'https://mybusiness.googleapis.com/v4';

async function read(step, url, options) {
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(url, { ...options, signal: AbortSignal.timeout(15000) });
      if (response.ok) return await response.json();
      // Only the status is reported: this repository's logs are public.
      throw Object.assign(new Error(`${step} answered ${response.status}`), { final: response.status < 500 && response.status !== 429 });
    } catch (error) {
      if (error.final || attempt === 3) throw new Error(error.final ? error.message : `${step} could not be reached`);
      await new Promise(done => setTimeout(done, attempt * 1000));
    }
  }
}

try {
  if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET || !GOOGLE_REFRESH_TOKEN || !GOOGLE_LOCATION) throw new Error('Google is not connected yet');
  const { access_token } = await read('Google sign in', tokenUrl, { method: 'POST', body: new URLSearchParams({ client_id: GOOGLE_CLIENT_ID, client_secret: GOOGLE_CLIENT_SECRET, refresh_token: GOOGLE_REFRESH_TOKEN, grant_type: 'refresh_token' }) });
  const { averageRating, totalReviewCount } = await read('Google reviews', `${apiUrl}/${GOOGLE_LOCATION}/reviews?pageSize=1`, { headers: { Authorization: `Bearer ${access_token}` } });
  if (!(averageRating >= 1 && averageRating <= 5) || !Number.isInteger(totalReviewCount) || totalReviewCount < 1) throw new Error('Google sent an unexpected answer');
  const asOf = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'America/Denver' });
  if (GITHUB_ENV) appendFileSync(GITHUB_ENV, `NEXT_PUBLIC_GOOGLE_RATING=${averageRating.toFixed(1)}\nNEXT_PUBLIC_GOOGLE_COUNT=${totalReviewCount}\nNEXT_PUBLIC_GOOGLE_AS_OF=${asOf}\n`);
  console.log('Google rating read for this build.');
} catch (error) {
  console.log(`::${required ? 'error' : 'warning'}::${error.message}. ${required ? 'The website keeps its current numbers.' : 'Using the saved numbers.'}`);
  if (required) process.exitCode = 1;
}
