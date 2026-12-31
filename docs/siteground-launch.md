# SiteGround launch

**Live since December 31, 2026.** Dr. Melton approved and Diego asked to go live. https://htsaudiology.com/ now serves this site, open to search. `SITEGROUND_TARGET` is `live`, so **every push to `main` changes the clinic's public website**. The review site is still updated and still hidden from search.

The old WordPress files were moved, not deleted, to `htsaudiology.com/wordpress-old-2026-12-31`, beside `public_html` and not reachable from the web. The database was not touched.

A move to free Cloudflare hosting is being prepared; see `docs/cloudflare-move.md`.

Still open:

- **hursthearing.com** is a separate SiteGround site that Diego has no access to. It still shows the former clinic's pages with a notice. When access arrives, back it up, move its WordPress files aside and put `hosting/hursthearing/.htaccess` in its web folder. Leave its DNS and email alone.
- **Texting** was not confirmed working at launch. Diego chose to keep the "call or text" wording because the texting provider needs the live site first. Ask again; if it is not coming, remove the wording and `clinic.smsHref` links.
- After a publish, clear the cache in SiteGround (Speed, Caching, Dynamic Cache) if an old page still shows.

## How publishing works

Every push to `main` updates the GitHub review site. `.github/workflows/siteground.yml` can also publish the same push to SiteGround. The repository variable `SITEGROUND_TARGET` controls it:

| Value | Result |
| --- | --- |
| not set | Nothing is sent to SiteGround |
| `test` | https://new.htsaudiology.com, password protected and hidden from search |
| `live` | https://htsaudiology.com, open to search (current state) |

`scripts/deploy-siteground.sh` stops without changing anything if the destination contains WordPress or files it did not put there. `hosting/siteground/.htaccess` holds redirects, security headers and caching. It was tested on local Apache; recheck the redirects on SiteGround at launch. `src/lib/site.ts` sets the address and search visibility.

## One time connection

Done December 28, 2026: `new.htsaudiology.com` created (covered by the existing wildcard certificate), an upload key imported in SSH Keys Manager, and four GitHub secrets set. SSH login was confirmed.

The test address is password protected through Protected URLs. SiteGround keeps that outside the website folder, so uploads do not remove it. HTTPS Enforce was turned on for it on December 31, 2026, so the password is never sent over an open connection. Publishing to `test` was turned on and the first upload succeeded. To stop it, delete the variable `SITEGROUND_TARGET`.

## Launch day checklist (done December 31, 2026)

**Ask Diego first: is texting working on the clinic's number?** The site says "call or text" and has tap to text links (`clinic.smsHref`). If the line cannot receive texts yet, remove them before going live.

1. Confirm written approval and the open items below.
2. SiteGround keeps automatic daily backups but shows no manual slots. Confirm a same day backup exists and also download the WordPress files and database.
3. Move, do not delete, the WordPress files out of `public_html`. Leave DNS alone: clinic email runs through Google.
4. Set `SITEGROUND_TARGET` to `live`, run the workflow, then clear the SiteGround cache.
5. Test pages, redirects, phone links, maps, booking, HTTPS and clinic email. Submit the sitemap in Google Search Console (the domain property was verified December 29, 2026 under Diego's account; keep both `google-site-verification` DNS records).
6. To undo: set `SITEGROUND_TARGET` to `test`, move the new files out, put the WordPress files back, clear the cache.

## Differences from the current live site

- **Booking.** Both sites now use the same CounselEAR request page. The new one embeds it at `/book/`.
- **Privacy and texting.** The new notice includes the live policy’s SMS wording, and `/privacy-policy/` redirects to it. Texting terms are at `/terms-and-conditions/`; the carrier can only review them once they are on the clinic domain. The clinic should confirm with its texting provider. The live policy lists `info@htsaudiology.com`; the new site uses `vikkij@htsaudiology.com`.
- **Contact form.** The live form sends from the page. The new one opens the visitor's email app.
- **Prices and coverage.** The site shows no prices (Dr. Melton, December 31, 2026). The two descriptions inside the CounselEAR calendar must match the Medicare wording on the site and carry no prices.
- **Old addresses.** `/hearing-aids/` and `/landing/` are unfinished template pages. They redirect to matching new pages. `/services/` is now a real page.
- **Old analytics.** The live site carries a retired Google Analytics tag. The new site has no analytics.
- **People.** The live contact page names the patient care coordinator. The new site does not.
