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

1. SiteGround, Domain, Subdomains: create `new.htsaudiology.com`, issue its SSL certificate, and password protect it (Security, Protected URLs).
2. SiteGround, Devs, SSH Keys Manager: add a key used only for this job. This key can reach the site's files, so treat it as a password.
3. GitHub, repository Settings, Secrets and variables, Actions. Secrets: `SITEGROUND_SSH_KEY`, `SITEGROUND_HOST`, `SITEGROUND_USER`, `SITEGROUND_KNOWN_HOSTS`. `SITEGROUND_KNOWN_HOSTS` is the server's verified host line for port 18765. Never commit these; the repository is public.
4. Set the variable `SITEGROUND_TARGET` to `test`, run the workflow, and check the test address.

## Launch day

1. Confirm written approval and the open items below.
2. Make a SiteGround backup and also download the WordPress files and database.
3. Move, do not delete, the WordPress files out of `public_html`. Leave DNS alone: clinic email runs through Google.
4. Set `SITEGROUND_TARGET` to `live`, run the workflow, then clear the SiteGround cache.
5. Test pages, redirects, phone links, maps, booking, HTTPS and clinic email. Submit the sitemap in Google Search Console.
6. To undo: set `SITEGROUND_TARGET` to `test`, move the new files out, put the WordPress files back, clear the cache.

## Differences from the current live site

- **Booking.** The live "Book Appointment" button opens a CounselEAR request page: https://www.hearinghealthportal.com/scheduling/schedule.aspx?key=103659-6479. The new site only has a day planner. Launching without a link to it would remove an existing service.
- **Privacy and texting.** The live policy, revised December 8, 2026, contains SMS terms that name `/privacy-policy/`. The new notice (November 14) has its own SMS terms, and the old address redirects to it. The clinic should confirm with its texting provider that this is acceptable.
- **Contact form.** The live form sends from the page. The new one opens the visitor's email app.
- **Prices and coverage.** CounselEAR publishes evaluation prices and Medicare details. The new site has none.
- **Old addresses.** `/hearing-aids/` and `/landing/` are unfinished template pages. They and `/services/` redirect to matching new pages.
- **Old analytics.** The live site carries a retired Google Analytics tag. The new site has no analytics.
- **People.** The live contact page names the patient care coordinator. The new site does not.
