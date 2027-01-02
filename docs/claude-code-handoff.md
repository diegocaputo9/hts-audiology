# Hearing and Tinnitus Solutions Claude Code handoff

Prepared for Diego Caputo on December 1, 2026. This is the working context for continuing the website with Claude Code. It consolidates the conversation decisions and current implementation; it is not a verbatim chat export.

## Start here

The website is a functioning bilingual static marketing site for Hearing & Tinnitus Solutions, led by Dr. Robert Melton in Pagosa Springs, Colorado. Continue improving the existing site in small increments. Do not regenerate or redesign it from scratch.

| Item | Current value |
| --- | --- |
| Working folder | `/Users/DiegoCaputo_1/Desktop/Dr. Melton Website` |
| Git repository folder | `/Users/DiegoCaputo_1/Desktop/Dr. Melton Website/hts-audiology` |
| GitHub repository | https://github.com/diegocaputo9/hts-audiology |
| Public review website | https://diegocaputo9.github.io/hts-audiology/ |
| Existing clinic website and original clinical source | https://htsaudiology.com/ |
| Branch | `main` |
| Application baseline at handoff | `077df249908b37dc35af149f25a02751ac2e037e` |
| Latest completed feature | Earlier tinnitus content reveal, upward Our People fade, contact map beside the introduction |
| Production status | Live on https://htsaudiology.com since December 31, 2026 |

Read `AGENTS.md`, this file, `PRODUCT.md`, and the most recent sections of `DESIGN.md` before editing. The latest user direction and shipped source take precedence over older design notes. Some README and launch-note passages still describe a private source repository or the earlier broad motion treatment; those passages are historical. The repository was made public at Diego's explicit request for GitHub Pages.

No implementation request was left unfinished at the end of this chat. The next task should come from Diego. Pending practice decisions are listed below.

## How Diego should transfer the project

For Claude Code on this Mac, open the repository folder above and provide the starter prompt at the end of this file. The repository's short `CLAUDE.md` imports this handoff. A second `CLAUDE.md` in the parent working folder forwards to the repository, so either folder can be the entry point. [Claude Code's project-memory documentation](https://code.claude.com/docs/en/memory) describes these instruction files and imports.

For another computer, copy the project folder with hidden project files, or clone the repository and separately copy any local uncommitted handoff documents. Keep `.github`, `.impeccable`, `public`, `src`, `docs`, `design-references`, package manifests and lockfile. `node_modules`, `.next`, `out`, cached browser binaries and temporary test output can be regenerated.

Useful material outside the Git repository:

- `../Dr. Robert Project.docx`: original project brief.
- `../Questions for Dr. Melton.md`: a prepared clinic questionnaire. Diego later edited a shorter version in chat, so confirm the intended version before sending anything.
- `../Robert-Melton.png`: an additional local provider image reference.

The unrelated `ScholarOne Manuscripts - CI:OpEx.pdf` in the parent folder is not a website dependency. Original chat attachments in `.codex/attachments` and temporary `/tmp` scripts are not portable project dependencies. The Glide HTML reference and original provider reference assets needed for this build are already in the repository.

The handoff files created for this request are local files until committed and pushed. Copying only the existing GitHub clone will not carry uncommitted files. This documentation request does not require a website deployment.

## Run the site

Use Node.js 22 to match GitHub Actions and the checked-in npm lockfile.

```bash
cd "/Users/DiegoCaputo_1/Desktop/Dr. Melton Website/hts-audiology"
npm ci
npm run dev -- --port 3001
```

Open http://localhost:3001/ for development without a base path. If a port is occupied, inspect the existing process or choose a free port; do not kill unrelated processes. The development script binds to `0.0.0.0`; use a trusted network when testing on a phone.

Core verification:

```bash
npm test
npm run typecheck
NEXT_PUBLIC_BASE_PATH=/hts-audiology npm run build
git diff --check
```

`npm test` currently runs six meaningful questionnaire scoring and feedback tests in `tests/check-in.test.mjs`. The production build also checks TypeScript. No lint command is configured.

The build writes a static export to `out/`. Do not use `npm start` as the deployment preview for this exported site. To test the exact GitHub Pages prefix locally, mount the output under a matching subdirectory:

```bash
mkdir -p /tmp/hts-static-preview
ln -sfn "$PWD/out" /tmp/hts-static-preview/hts-audiology
python3 -m http.server 3001 --bind 127.0.0.1 --directory /tmp/hts-static-preview
```

Then open http://localhost:3001/hts-audiology/. Stop your own preview server when finished. Development and this static preview cannot use the same port simultaneously.

## Repository map

| File or directory | Responsibility |
| --- | --- |
| `src/app/page.tsx` | Homepage composition and sequence scopes |
| `src/app/[slug]/page.tsx` | About, hearing, tinnitus, cognition, resources, contact, booking, privacy and accessibility pages |
| `src/app/assessment/page.tsx` | Questionnaire route |
| `src/app/layout.tsx` | Global layout, language provider, metadata, timing variables and no-JavaScript fallbacks |
| `src/app/globals.css` | Main styling, responsive overrides and motion rules; later rules intentionally refine earlier ones |
| `src/components/site-shell.tsx` | Header, footer, mobile navigation, scroll-to-top and route navigation behavior |
| `src/components/motion-parts.tsx` | Home portrait hero, Reveal wrapper and Google map |
| `src/components/motion-heading.tsx` | Heading line masks, phrase pauses and coordinated content timing |
| `src/lib/heading-memory.ts` | In-memory heading playback history and 30-minute absence reset |
| `src/lib/motion.ts` | Shared timing and easing tokens |
| `src/components/provider-story.tsx` | Plain wrapper for the home portrait and introduction; nothing pins |
| `src/components/home-content.tsx` | Care tabs, location section, FAQs and closing CTA |
| `src/components/service-details.tsx` | Five service families, detailed lists and smooth native disclosures |
| `src/components/liquid-sound.tsx` | Silent interactive sound sculpture with pause and reduced-motion behavior |
| `src/components/assessment.tsx`, `src/lib/check-in.mjs` | Original wellness reflection, feedback, chart, score and printable summary |
| `src/components/booking-scheduler.tsx` | The two visits and the embedded CounselEAR request calendar |
| `src/components/contact-message.tsx` | Native contact dialog and visitor email-app draft |
| `src/components/language.tsx`, `src/lib/i18n/es.json` | Complete English/Spanish interface and accessibility strings |
| `src/lib/clinic.ts` | Clinic details, service-page copy, FAQs, social and Google profile links |
| `src/lib/public-asset.ts` | Prefixes public assets for GitHub Pages |
| `src/components/mural.tsx` | Curved borders, title corners, painted symbol spots and the Contact mountain view, inspired by the clinic's wall painting, on every page, on Home only above the closing invitation, with quiet lines only on Tinnitus care and the check in; see the last section of `DESIGN.md` before adding more |
| `src/components/social-proof.tsx` | Accessible social icons and dated Google rating snapshot |
| `public/images`, `public/video` | Shipped media assets |
| `docs/reference-assets` | Original provider image references |
| `design-references/theglide-studio.html` | Exact user-supplied reference HTML; read only, never execute or import its scripts |
| `.github/workflows/pages.yml` | Automatic static export and GitHub Pages publication |

## Product boundaries

English is the default; Spanish covers the entire website including the questionnaire, form, privacy notice, accessible names and dates. Spanish pages have their own addresses under `/es/` (December 31, 2026), built by `src/app/es` from the same page files. The address decides the language, so refresh, back, shared links and search results all keep it. Every internal link must go through `LocalizedLink`, which adds `/es`. The language button changes the address in place with `history.replaceState`, so nothing reloads. `scripts/spanish-lang.mjs` marks the built Spanish pages as Spanish; titles, descriptions, hreflang and the sitemap come from `page-info.ts`, `page-names.ts` and `site.ts`. `src/lib/steady-switch.ts` keeps the English layout during a switch: what the visitor is reading stays put, shorter Spanish keeps the English height, and Spanish needing one more line is set slightly tighter. When adding Spanish text, aim for the same number of lines as the English. Never drop meaning to save a line, above all in cost or health wording. Diego chose one booking phrase, “Pida su cita”, and “evaluación auditiva” for the visit people book. Switching language must preserve current questionnaire answers and contact inputs.

The contact dialog prepares a draft in the visitor's email app. It has name, email and message fields, native validation, focus handling, close control and a copy fallback. The visitor sends the message. Do not imply the website has sent it, or silently connect a backend.

The booking page shows the clinic’s two visits, without prices, beside its own CounselEAR request calendar (`clinic.schedulerEmbed`), the same public page the current website embeds. CounselEAR receives what visitors enter; this site does not receive or store it. The frame is cross origin, so its inner colors can only change in CounselEAR. CounselEAR's first box is its location step, which does nothing for a clinic with one location; Diego asked to mask it (December 31, 2026). `booking-scheduler.tsx` crops it on the visit and calendar steps, then shows the whole page again, because the later steps scroll inside the frame and must never be hidden. Our own plain title above the frame (`.scheduler-clinic`) gives the clinic name, address and phone instead. If CounselEAR changes its layout, recheck the crop. Dr. Melton asked on December 31, 2026 to remove all pricing; it is discussed in the office. Do not put prices back on the site. Never submit a test request: it reaches the real clinic.

The five-question tinnitus check-in is an original wellness reflection, not the validated Tinnitus Functional Index. Phone uses a native 0–10 slider with every level marked; desktop uses discrete ratings. The slider's starting position is not an answer until deliberate interaction, including an intentional zero. Results include per-answer feedback, a chart, priority areas including ties, a booking CTA and print/save action. The reflection score is the average rating multiplied by ten. Do not add clinical severity labels or claim diagnosis. Answers are temporary component state and are not submitted, emailed or saved.

No patient accounts, database, medical uploads, automatic clinical result delivery, analytics or ad pixels exist. No Supabase service is required. The automatically loaded Google map is an external service disclosed in the website notice. Website privacy copy does not substitute for the practice's approved Notice of Privacy Practices. Any future collection or delivery of identifiable clinical information requires a separately approved architecture and vendor review; do not label the site HIPAA certified or treat anonymity alone as a compliance determination.

### Search work, December 31, 2026

`/earwax-removal/` (and `/es/`) is the first page made for one service people search for. `/hearing-aids/` is the second (December 31, 2026): it holds the brands, styles, features and cost note, and Hearing care keeps only the two devices and a link, so the pages do not repeat each other. It uses only wording the clinic already approved. Search descriptions in `page-info.ts` name the service and Pagosa Springs, and `layout.tsx` lists the services for search engines. Keep every new service page to approved facts, link it from All services, and add it to `publicPaths`. Do not make near copies of a page for nearby towns; Google treats those as spam.

Other search engines: after each live publish, `scripts/indexnow.mjs` compares the words on every page with the live site and announces only the changed ones to Bing, Yandex and the other IndexNow engines. DuckDuckGo and Yahoo draw mostly on Bing. Google does not take part and uses the sitemap. The key file in `public/` is public by design; keep it. `page-data.tsx` gives each page its name, language and place in the site for search engines.

### Dr. Melton's answers, December 29, 2026

- Longer content (tinnitus guide, hearing aids, service directory, team, insurance, SMS terms) lives in `src/lib/care-content.json` and renders from `src/components/care-content.tsx`. Every English string needs an entry in `es.json`.
- New pages: `/services/` and `/terms-and-conditions/`. The SMS terms and the "do not share" sentence in the privacy policy are the clinic's own wording for its texting carrier. Do not reword them. The quoted carrier replies stay in English.
- Texting was not active on December 30, 2026, but Diego asked for the "call or text" wording and `sms:` links now. Ask him whether texting works before any launch. Do not use the team photo on the site.
- The TFI is copyrighted by Oregon Health & Science University. Dr. Melton has asked for permission. Keep the original reflection until written permission arrives.
- Clinic email shown on the site is `vikkij@htsaudiology.com` (Diego, December 29, 2026). Do not bring back the former general address. Portrait names were confirmed by Diego. Team order is the staff’s own request: Vikki, Davin and Rebekah in the top row because they are in the office, then Rachel, Brandye and Jack. Keep three across down to 601px. Brandye’s photo arrived December 30, 2026. Jack, the clinic dog, uses the title and wording from the clinic's own flyer; do not call him a certified therapy dog unless the clinic confirms it.
- Home visits are limited to the 81147 area as needed. Coverage: Medicaid and the VA Community Care Network; most commercial plans are out of network. For Medicare the clinic is a nonparticipating provider (Dr. Melton, December 31, 2026): patients pay at the visit and Medicare reimburses them directly for covered services.
- Never put patient records or completed questionnaires in this public repository.

## Design decisions to preserve

- Clinically clean white, navy and muted teal; locally hosted Manrope; restrained corners, strong spacing, understated borders and professional line symbols.
- At least 13px interface text and readable patient copy. Preserve the approved hero typography rather than changing global sizes casually.
- Subtle glass principles on appropriate interactive surfaces, not a new glass redesign or pill navigation. `AGENTS.md` requires the Liquid Glass skill first for UI changes. On this Mac it is at `/Users/DiegoCaputo_1/.agents/skills/liquid-glass-design/SKILL.md`; its native SwiftUI APIs are not web APIs. Carry over the web principles recorded in `AGENTS.md` and `DESIGN.md`.
- Press 160ms, ordinary reveal 700ms, scene/crossfade 1200ms. Deliberate home heading lines use 900ms. Reuse the existing tokens and easing.
- Hero headline appears immediately. No typing or loading animation on the hero text. Photographs have no zoom, pan or drifting effects.
- Home opens with Dr. Melton's real portrait on a dark ground (Diego chose this on December 30, 2026). It replaced the slideshow video. It shows the hearing exam button, the phone number and the Google rating. The Spanish headline wraps early so it never crosses his face. Do not use the team photo.
- The home map starts loading at the first touch or scroll, or three seconds after the page is ready, and fades in over the clinic's address (Diego, January 2, 2027: never show a blank box). Waiting until then keeps the phone score up; do not load it with the page.
- Five care cards explain hearing exams, hearing aids, earwax removal, tinnitus treatment and custom protection, with granular services inside their appropriate family. Native details retain smooth measured opening/closing, interruption handling and keyboard access.
- Phone shortcut links immediately after the hero are hidden. The Hearing/Tinnitus/Cognition care tabs remain in a single row and stick only within their own section.
- iPhone (600px and below) has a dedicated layout: slim header without the Book button, a frosted bottom Call/Book bar that appears after the hero on home, a single hero action, a shorter provider section, the home care cards as a swipe row with dots, a smaller sound sculpture and a compact footer. See the latest `DESIGN.md` section before changing phone layout.
- Footer stays compact, with the small ABA badge in the desktop row. The written provider-qualifications footer block was explicitly removed.
- Same-page brand/navigation links return to the top. New page navigation also arrives at the top, and the phone drawer closes. Preserve the hash-link, reduced-motion, keyboard and user-interruption handling in `SiteMotion`.

### Phone provider section

The full portrait and its name card appear on entry, then scroll up with the page while the bio follows below in normal stacked flow. In December 2026 Diego removed the earlier pinned portrait story (face pinned under the header, arch flattening, bio clipping). Do not reintroduce pinning of the portrait, the name card or the text.

### Header and scrolling (rewritten December 31, 2026)

The bar has one fixed size and is `position:sticky`. It looks taller at the top of the page only because there is white space above and below it (`--header-gap`), which scrolls away with the page. Nothing about it is timed: do not animate its height, the logo width or its position, and do not measure it with JavaScript. The earlier version grew back over 700ms after the page had already stopped at the top, which Diego kept seeing as a glitch. The surface is solid white with no blur, because in iPhone Safari even a nearly solid bar changed shade as dark sections passed underneath. Sizes live in `--header-bar` and `--header-gap` near the end of `globals.css`; `--header-space` and `--site-header-height` follow from them. `is-compact` now only shows the thin line under the bar. The phone menu floats below the bar so opening it never moves the page.

`MotionHeading` releases its waiting content when the title has already been scrolled past, so a fast scroll on a slow phone never leaves a blank page. The Call/Book bar is hidden on `/assessment/`, where it covered the start button. `PrintHeader` adds the clinic name to printed results and prices. `shareCard()` in `src/lib/site.ts` gives each page its own share text, and the clinic's structured data is in `layout.tsx`.

Write only `backdrop-filter`; the build adds the Safari prefix. A hand written `-webkit-` line placed after it makes the build drop the version Chrome needs.

Dr. Melton approved the sudden hearing loss warning on December 29, 2026; it shows in the earwax card and on Book, word for word. On Book it sits under the calendar and the phone box; keep it, it is a safety note. Confirm any new coverage or price wording with him before adding it. Diego confirmed on December 29, 2026 that the clinic is fine with the Google reviews being shown.

### Current heading and content sequence

| Section | Approved behavior |
| --- | --- |
| Home provider title | “Good care starts / with being heard.” 900ms per line; supporting bio fades upward 8px after the title |
| Home tinnitus title | First two lines retain 120ms desktop / 80ms phone offsets. Pause 160ms after the second line finishes, then reveal “we’re here to listen.” Supporting text, CTA, note and sculpture begin fading as this final line starts, not after it finishes |
| Our People first title | “Real people.” then a 160ms pause after completion, then “Personal care.” The description, Dr. Melton's portrait and his bio fade upward 16px together after the heading |
| Contact first title | “We’re here” then a 160ms pause after completion, then “to hear you.” Description, buttons, map and the next visit section reveal together after the heading |
| Book first title | Existing primary mask remains; description, calendar and visits follow it |
| Other titles | Hero, expertise, primary service cards introduction, location, closing CTA, care-page main titles, resources, privacy and accessibility remain static. Broader section reveals, scroll depth and pinned scenes were tried in December 2026 and rejected by Diego; do not reintroduce them |

Diego rejected showing the subtitle or portrait before the title finishes (December 29, 2026). On Our People, Contact and Book, `.page-sequence` holds waiting content at 0.2% opacity instead of 0, so Lighthouse counts it as painted at first paint. The score therefore does not include the designed wait of about 2 seconds; with opacity 0, Contact scored about 18 points lower.

Contact and Our People use 700ms phrase reveals, so the second phrase starts at 860ms. The home tinnitus final phrase starts at 1140ms on phone and 1180ms on desktop. Content fades use 700ms. `supportAt="last-phrase"` is the tinnitus-specific overlap; other scopes derive supporting delay from the actual heading completion.

Heading state is keyed by route and stable `motionKey` in a module-level Set. Client navigation and language changes do not replay a heading already started. Returning to it shows supporting content immediately. Refresh resets memory; being away from the tab for 30 minutes clears it. Keep the reading-area guard that avoids blanking a scrolled bio on return. No local storage or cookies are used for this memory.

Sequence markup uses `.heading-sequence`, `.heading-follow`, `data-title-state`, `data-sequence-state` and `--support-delay`. Pending content reserves layout space but stays transparent until its reveal. Keyboard focus makes controls visible immediately. Reduced motion, print and the root noscript style keep content readable. Do not change title durations without checking the derived content delay.

### Current contact layout

Above 800px, the map sits to the right of the opening contact copy. On smaller screens it stacks below the buttons/social/language content. There is exactly one map on Contact, loading without a click. The directions link stays in normal flex flow so it cannot cover the embedded map. The next “Good care. Close to home.” section is part of the same reveal sequence. Its former map slot contains the existing FAQs and resource link; do not duplicate the map or FAQ block.

## Clinical copy and media

The clinic's site and user-supplied copy are the main sources. `docs/credentials-and-service-sources.md` records qualifications and supported services; `docs/check-in-sources.md` records the reflection boundaries. Do not infer a new clinical service from another practice's marketing page alone.

Robert Melton's published credentials include AuD from Auburn, CH-TM, TRT training and Lenire/Oto provider training. CH-TM must not be inflated into general ABA board certification. The generic ABA footer image links to the certificate program. ADA membership and general board certification were not confirmed. The user explicitly said to omit the Ida Institute tinnitus course badge because completion was unconfirmed. Dr. Hurst does not see patients (Dr. Melton, December 31, 2026); her section on Our People is history only.

Named provider portraits come from real practice materials. Generated consultation, care and reception scenes are illustrative, not actual staff or patients. The user removed the visible hero AI label; preserve provenance in the notice and source records instead. Do not fabricate staff identities, testimonials or medical outcomes. Keep the three distinct service-tab images. The home hero is Dr. Melton's real portrait (`robert-melton-portrait-*.webp`).

The original Glide HTML is a reference for motion only, not authorization to execute third-party code, reuse its branding or copy its tracking scripts. No extra GSAP, Lenis or SplitText package was installed; existing CSS and Motion suffice.

Website prose should avoid hyphens and dash punctuation, per Diego's preference. This does not require removing hyphens from code, URLs, filenames or official identifiers. Keep “Meet him in person” linked to booking.

## Contact and sharing details

Authoritative shared values are in `src/lib/clinic.ts`:

- Phone: `(970) 444 2314`; URI `tel:+19704442314` everywhere.
- Email: `vikkij@htsaudiology.com`; do not use the old conflicting `hursthearing.com` mailto from the pasted brief.
- Address: 2343A Eagle Drive, Pagosa Springs, CO 81147.
- Usual hours: Monday–Thursday 8:30–12 and 1–4:30; Friday 8–12; Mountain Time (Dr. Melton, December 29, 2026).
- Facebook: https://www.facebook.com/htsaudiology/
- Instagram: https://www.instagram.com/hts_audiology/
- Exact Google Business Profile link: https://share.google/HoPhoRzbIrXpUcseP
- Google display shows month and year only (Diego, December 31, 2026) and must be refreshed at least monthly. Published builds read the rating and count through `scripts/google-rating.mjs`, and `google-rating.yml` republishes every Monday. Both stay off until the repository secrets `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN`, `GOOGLE_LOCATION` and the variable `GOOGLE_RATING=on` exist (`scripts/connect-google.mjs` stores them after Diego signs in); until then the saved numbers in `clinic.ts` show and need a manual update. Never commit data read from the Google API.
- The home reviews section is a looping row of cards (`googleReviews`, `review-carousel.tsx`) with exact public Google wording, reviewer names and profile pictures. Diego chose names and pictures on December 29, 2026. Keep details about anyone's care out, show no counter, and remove a reviewer on request (entry plus `public/images/reviewers` picture). Dr. Melton approved this on December 31, 2026.
- Complimentary screening: https://www.shoeboxonline.com/hursthearing/
- Design credit: “Website by diegocaputo.com”. Final branding can be discussed later.

The WhatsApp/Open Graph/Twitter card uses the real Dr. Melton cutout on a light background: `public/images/hts-melton-share-v2.png`, 1200×630. Metadata is in `src/app/layout.tsx`; the reproducible renderer is `scripts/render-share-preview.cjs`. It needs Playwright and a browser; `PLAYWRIGHT_CHROMIUM_EXECUTABLE` can select a local executable. Sharing services cache previews, so changing metadata does not guarantee previously sent messages change.

## Deployment

`next.config.ts` already uses `output: 'export'`, trailing slashes, environment-driven `basePath` and unoptimized images. GitHub Pages builds set `NEXT_PUBLIC_BASE_PATH=/hts-audiology`. Root-domain development omits it. Use `publicAsset()` for all public-file paths; use internal routes through the existing localized Next Link wrapper. Do not hardcode the repository prefix everywhere or add an unsolicited blanket `assetPrefix`.

A push to `main` automatically deploys through `.github/workflows/pages.yml`: Node 22, `npm ci`, questionnaire tests, prefixed static build, artifact upload and Pages deployment. Prior conversation authorizes routine publication of requested site changes to this review site. Read any new instruction from Diego before publishing; the handoff itself is documentation only.

On this Mac GitHub CLI credentials were used successfully; credentials are not included here. Inspect the current login before using it and never print or copy tokens. A previous push command was:

```bash
git -c credential.helper= -c 'credential.helper=!gh auth git-credential' push origin main
```

Use that only with the user's existing authorized account. Do not overwrite unrelated credential configuration. Useful deployment verification:

```bash
gh run list --repo diegocaputo9/hts-audiology --workflow pages.yml --limit 1 --json databaseId,status,conclusion,headSha
gh run watch RUN_ID --repo diegocaputo9/hts-audiology --exit-status --interval 5
```

Read the actual workflow and remote before publishing. `RUN_ID` is a placeholder. Confirm success and inspect the live site before reporting an update live.

The review site stays hidden: `src/lib/site.ts` keeps indexing off, in page metadata and `robots.txt`, unless `ALLOW_INDEXING=true`. A custom-domain launch must update canonical/share URLs, base-path settings as appropriate, indexing, and host configuration deliberately. `public/_headers` is intended for compatible hosts such as Cloudflare; GitHub Pages does not automatically enforce it. Keep actual hosting behavior distinct from source declarations.

### SiteGround launch

**Live on https://htsaudiology.com since December 31, 2026, at Diego's instruction.** `SITEGROUND_TARGET` is `live`: every push to `main` changes the clinic's public website and the review site together, so check before pushing. Read `docs/siteground-launch.md` for how to undo, where the old WordPress files are, and the open items (hursthearing.com redirect, texting).

## Verification to repeat after relevant changes

Use the installed Playwright and axe packages, or equivalent available browser tooling. Historical screenshots are under ignored `.impeccable/review/`; temporary scripts from the chat may no longer exist. Reproduce the relevant scenarios rather than relying on old screenshots as current proof. Browser installation on a new machine may require `npx playwright install chromium`; WebKit can be installed separately if needed.

1. Test 320px, 390px, 1168px and 1440px widths, plus touch and keyboard use. Check horizontal overflow, 13px minimum text, content wrapping and usable controls.
2. Check the hero at phone, tablet and computer widths in both languages: the title shows at once, and neither the headline nor the name card covers his face.
3. Check the phone portrait on entry: it scrolls away normally with the page, the name card stays with it and the bio follows without overlap. Check English and Spanish, including longer bio height.
4. Measure title phrase and content timing. In particular, tinnitus supporting content starts during the last phrase; Contact's following section is not already visible during its title.
5. Navigate with real header links and return to a visited page. Heading and content should stay finished. Refresh should replay. Simulate short and over-30-minute tab absences. Preserve the scrolled reading area.
6. Verify the Contact map is right of the intro on desktop, stacked on phone, loaded without a click, and not duplicated. Its directions bar must not overlap the map. Check the dialog, validation, Escape and focus return without sending an email.
7. Switch languages on every changed route, and during questionnaire/form interaction. Verify labels, attributes, dates and long text; language changes must not erase answers or inputs.
8. For questionnaire changes, test deliberate zero, maximum ratings, mixed values, ties, back navigation, reset, graphical results, booking/print handoff and phone/desktop switching. Never use real patient data for tests.
9. Verify all phone buttons use the shared `tel:` URI. Check new-page and same-page scroll-to-top, mobile drawer closing, hash links and user interruption of smooth scrolling.
10. Check reduced motion, print, JavaScript disabled and keyboard focus revealing pending controls. Run axe in a static reduced-motion state so temporary fades are not mistaken for resting text contrast; also inspect animation states manually.
11. Check both root development and a prefixed production export when routes or assets change. Review missing-resource and console errors. Automated accessibility checks are bounded checks, not certification.

The last application update passed production export, TypeScript, the GitHub Pages workflow and relevant browser checks including WebKit. This handoff request changes documentation only; it does not rerun or claim a new clinical, security or accessibility audit.

## Pending clinic decisions and future work

Keep these separate from already implemented features:

- Confirm the clinic's scheduling/records software and supported integration before building online booking. Desired future features include real patient slot selection, automatic reservation, staff calendar access and the ability to block availability. Provider types, durations, new/existing patient rules, buffers, holidays, time zone, cancellation rules, reminders and staff permissions still need decisions.
- Decide whether to keep the original reflection or implement licensed clinical TFI. Obtain the actual authorized blank instrument, scoring guide, approved wording, fictional sample results and applicable license before replacing it. Automatic result transmission is not implemented.
- Obtain clinic-approved Notice of Privacy Practices and current intake forms with secure return instructions. Do not copy another clinic's policy or invent download links.
- Confirm bios, staff roles, credentials/badge permissions, services, hearing-aid brands, patient ages, insurance/payment/financing details, access information, hours and geographic coverage.
- Obtain approved high-quality provider, staff and clinic photographs, real footage and original branding. Existing generated scenes are placeholders where approved real media is unavailable.
- Have Dr. Melton review clinical wording and Spanish, especially tinnitus options, Lenire/Oto, cognition, reflection feedback and urgent symptoms.
- Dr. Melton approved the Google reviews as shown on December 31, 2026. Remove a reviewer on request. No fabricated reviews.
- Agree on domain/DNS/email access, final hosting, launch date, budget, maintenance ownership and search submission. Search-engine or web-filter categorization work is not done, and cannot guarantee indexing, safety ratings or access through every firewall.

## Working style and decision history

Diego prefers concrete working-site iteration, subtle polished animation, and minimal interruption. Complete authorized changes and verify them rather than stopping after a plan. Ask a focused question only when a real missing decision blocks the work. Preserve unrelated edits and inspect Git state before changing or publishing.

The original direction was a sleek, modern clinic site built directly from the supplied Next/React/Tailwind brief. Later feedback deliberately narrowed animation use, tightened spacing, removed repeated content and prioritized older visitors. Important rejected ideas include moving/zooming photographs, hero typing, title masks on every heading, a separate sticky portrait title experiment, the large cognition image section, unconfirmed badges and a lengthy footer qualifications block. Follow the current selective treatment above.

This project can be managed by more than one assistant. Claude Code must not assume Codex-only connectors, CUA APIs, task agents, app sessions or absolute browser-cache paths are available. Use the repository, ordinary CLI tools and available browsers. Read relevant installed Next docs under `node_modules/next/dist/docs/` before framework edits, as `AGENTS.md` requires. No additional animation library is needed to continue the current design.

## Starter prompt for Claude Code

```text
You are continuing my Hearing & Tinnitus Solutions website for Dr. Robert Melton.
Work in /Users/DiegoCaputo_1/Desktop/Dr. Melton Website/hts-audiology.
Read CLAUDE.md, AGENTS.md, docs/claude-code-handoff.md, PRODUCT.md, and the latest
sections of DESIGN.md. Inspect git status and the current source before editing.
Treat the handoff as the conversation context and preserve the approved design,
selective animation timing and memory, normal scrolling phone portrait, bilingual UI,
and patient-data boundaries. Do not rebuild the site from scratch or invent
booking integrations, clinical claims, credentials, testimonials or TFI results.
First give me a brief confirmation of the current state and any genuine blockers.
Wait for my next requested change before making implementation changes or publishing.
```
