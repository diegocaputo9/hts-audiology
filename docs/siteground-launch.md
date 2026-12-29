# SiteGround launch plan

Prepared December 28, 2026. The clinic's WordPress site at https://htsaudiology.com/ is still live and unchanged. Do not replace it until Diego confirms Dr. Melton's approval.

## How publishing works

Every push to `main` updates the GitHub review site. `.github/workflows/siteground.yml` can also publish the same push to SiteGround. The repository variable `SITEGROUND_TARGET` controls it:

| Value | Result |
| --- | --- |
| not set | Nothing is sent to SiteGround (current state) |
| `test` | https://new.htsaudiology.com, hidden from search |
| `live` | https://htsaudiology.com, open to search |

`scripts/deploy-siteground.sh` stops without changing anything if the destination contains WordPress or files it did not put there. `hosting/siteground/.htaccess` holds redirects, security headers and caching. It was tested on local Apache, not yet on SiteGround. `src/lib/site.ts` sets the address and search visibility.

## One time connection

Done December 28, 2026: `new.htsaudiology.com` created (covered by the existing wildcard certificate), an upload key imported in SSH Keys Manager, and four GitHub secrets set. SSH login was confirmed.

Remaining: password protect `new.htsaudiology.com` (Security, Protected URLs), check whether SiteGround stores that protection in the folder's `.htaccess` so uploads do not remove it, then set the variable `SITEGROUND_TARGET` to `test`.

## Launch day

1. Confirm written approval and the open items below.
2. SiteGround keeps automatic daily backups but shows no manual slots. Confirm a same day backup exists and also download the WordPress files and database.
3. Move, do not delete, the WordPress files out of `public_html`. Leave DNS alone: clinic email runs through Google.
4. Set `SITEGROUND_TARGET` to `live`, run the workflow, then clear the SiteGround cache.
5. Test pages, redirects, phone links, maps, booking, HTTPS and clinic email. Submit the sitemap in Google Search Console.
6. To undo: set `SITEGROUND_TARGET` to `test`, move the new files out, put the WordPress files back, clear the cache.

## Differences from the current live site

- **Booking.** Both sites now use the same CounselEAR request page. The new one embeds it at `/book/`.
- **Privacy and texting.** The new notice includes the live policy’s SMS wording, and `/privacy-policy/` redirects to it. The clinic should confirm with its texting provider. The live policy lists `info@htsaudiology.com`; the new site uses `howdy@htsaudiology.com`.
- **Contact form.** The live form sends from the page. The new one opens the visitor's email app.
- **Prices and coverage.** The booking page repeats the CounselEAR prices. Change both together.
- **Old addresses.** `/hearing-aids/` and `/landing/` are unfinished template pages. They and `/services/` redirect to matching new pages.
- **Old analytics.** The live site carries a retired Google Analytics tag. The new site has no analytics.
- **People.** The live contact page names the patient care coordinator. The new site does not.
