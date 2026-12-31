# Moving hosting from SiteGround to Cloudflare

Goal (Diego, December 31, 2026): Dr. Melton stops paying for SiteGround hosting.

**Status: test copy only.** https://hts-audiology.diegocaputo9.workers.dev runs in Diego's Cloudflare account, hidden from search. The clinic domain, DNS, email and SiteGround are unchanged, and pushes to `main` still publish to SiteGround. The test copy does not update by itself.

## Update the test copy

```bash
NEXT_PUBLIC_SITE_URL=https://hts-audiology.diegocaputo9.workers.dev npm run build
cp hosting/cloudflare/_headers hosting/cloudflare/_redirects out/
npx wrangler@4 deploy --config hosting/cloudflare/wrangler.jsonc
```

`hosting/cloudflare/` carries the same redirects and security headers as `hosting/siteground/.htaccess`. Change both until SiteGround is gone. The `www` redirect depends on the host name, so it must be a Redirect Rule in Cloudflare once the domain is there.

## Steps left, each needs Diego's go ahead

1. Choose the account. Recommended: a free one owned by the clinic, with Diego as a member.
2. Add htsaudiology.com to Cloudflare and copy every DNS record from SiteGround's DNS editor. Email is Google Workspace: keep MX `1 smtp.google.com`, `google._domainkey`, `_dmarc` and both `google-site-verification` records. SPF names only SiteGround's mail service today; it should include `_spf.google.com`. Compare with `dig @ns1.siteground.net`; ordinary lookups on Diego's Mac return wrong MX answers.
3. Add a publish workflow with a Cloudflare key that Diego creates and saves as a GitHub secret. Build it with the live settings (`NEXT_PUBLIC_SITE_URL=https://htsaudiology.com`, `ALLOW_INDEXING=true`).
4. Change the nameservers at SiteGround, which is also where the domain is registered (until November 2027). Then connect the domain and `www`, and test pages, HTTPS, redirects, booking and email.
5. Keep SiteGround running about two weeks. Download the old WordPress files (`wordpress-old-2026-12-31`) and the database first.
6. Cancel only the hosting, preferably by turning off its renewal. Keep the domain registration, or transfer it.

hursthearing.com: Diego says it is old and no longer used. Dr. Melton still wants people who search the old name sent to the new site, so keep that domain registered and forward it. Its hosting is a separate SiteGround site we cannot open yet.
