# TODO & Pre-Launch Checklist

Items that are intentionally deferred, empty, omitted, or pending verification before routing live homeowner leads.

## Pre-Ranking / Launch Config

- [ ] **`trackingPhone` is currently empty** in `src/config/site.ts`. All `tel:` call buttons are intentionally hidden. No placeholder phone number is rendered anywhere on the site. Add the live tracking number once a contractor partner is signed and the site begins ranking.
- [ ] **`PUBLIC_WEB3FORMS_ACCESS_KEY` is not configured.** The quote form currently renders `"Online requests are not active yet."` and prevents submission. Set the real key in `.env` (local testing) and Cloudflare Workers build variables before launch.
- [ ] **`contractorName` is empty and `contractorVerified` is `false`.** Do not describe contractors as licensed or insured on the site until credentials, county registrations, and insurance certificates are directly verified and `contractorVerified` is flipped to `true` in `src/config/site.ts`.
- [ ] **`analyticsId` is empty.** Wire up analytics snippet if needed; vanilla JS already dispatches `sis:call_click` and `sis:form_submit` events and pushes to `window.dataLayer` / `window.gtag` when present.

## Legal & Compliance Review

- [ ] **Review consent checkbox wording** in `src/components/QuoteForm.astro` with legal counsel before routing live paid or partner calls/leads (including any TCPA / Indiana telemarketing or automated follow-up wording required for your partner workflow).
- [ ] **Review `/privacy` and `/terms` drafts** with legal counsel before enabling live submissions, especially adding a real contact email or mailing notice if legally required in your operating jurisdiction.

## Cloudflare & DNS Setup

- [ ] Confirm custom domain route in `wrangler.toml` (`southernindianaseptic.com`) before production deploy.
- [ ] Configure a `301` redirect rule in Cloudflare from `www.southernindianaseptic.com/*` to `https://southernindianaseptic.com/$1`.
- [ ] Confirm `workers_dev = false` and `preview_urls = false` remain set in `wrangler.toml` so no `*.workers.dev` duplicates get indexed.
- [ ] Verify exact `robots.txt`, canonicals, and `sitemap-index.xml` in Google Search Console after launch.

## Media & Assets

- [ ] **Source licensed field photos** for `public/images/` (with matching `.webp` files). `FieldPhoto.astro` currently omits photo slots cleanly when files do not exist so zero broken images appear. Once licensed photos are added, wire `heroPhoto` into city frontmatter and below-the-fold sections.

## Content Gaps / Unverified Local Items Intentionally Omitted

- [ ] Exact Bartholomew County Health Department desk hours were not confirmed in an official snippet during research; the Columbus page instructs homeowners to contact the office directly for current hours.
- [ ] Specific neighborhood-level soil series names (and exact depth to fragipan or seasonal water tables) were intentionally omitted from Columbus, Franklin, and Martinsville city pages because parcel-level conditions require an on-site soil scientist evaluation and exact parcel lookup in USDA NRCS Web Soil Survey.
- [ ] Exact county septic permit dollar fees and local sewer connection distance thresholds (exact feet) are omitted to avoid stale or unverified numbers; homeowners are linked directly to each county health department and municipal utility.
- [ ] Verify exact current URL paths for Johnson County Health Department's direct Onsite Septic document center subpage (currently links cleanly to `https://johnsoncounty.in.gov/` so no broken deep link is shipped).
- [ ] Confirm whether US-31 should be listed on Columbus road access once double-checked against INDOT corridor maps (currently only I-65 and SR-46 are cited for Columbus).

## Phase 2 Cities to Research & Add (`src/content/cities/`)

- [ ] Bloomington (Monroe County)
- [ ] Seymour (Jackson County)
- [ ] Bedford (Lawrence County)
- [ ] Greensburg (Decatur County)
- [ ] Madison (Jefferson County)
- [ ] Jeffersonville (Clark County)
- [ ] New Albany (Floyd County)
