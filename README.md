# Southern Indiana Septic

Static Astro lead-generation site for `southernindianaseptic.com`, built for Cloudflare Workers Static Assets with Web3Forms lead capture.

This site is an independent referral service that connects Southern Indiana homeowners with local septic contractors. It does not perform septic work directly.

## Local Setup

1. Install dependencies:
   ```sh
   npm install
   ```
2. Copy the environment example if you want to test active form submissions locally:
   ```sh
   cp .env.example .env
   ```
   Replace `YOUR_WEB3FORMS_ACCESS_KEY_HERE` with your Web3Forms access key. Do not commit `.env`.
   If `PUBLIC_WEB3FORMS_ACCESS_KEY` is missing or left as the placeholder, the form intentionally renders an honest notice (`"Online requests are not active yet."`) and blocks submission.
3. Run the dev server:
   ```sh
   npm run dev
   ```
4. Type-check and build:
   ```sh
   npm run build
   ```
   This runs `astro check && astro build` and outputs static files to `./dist` with `trailingSlash: 'never'` and `build.format: 'file'`.

## Cloudflare Workers Static Assets Deployment

`wrangler.toml` configures:
- `assets.directory = "./dist"`
- `assets.html_handling = "drop-trailing-slash"`
- `assets.not_found_handling = "404-page"`
- `workers_dev = false` and `preview_urls = false` (prevents `*.workers.dev` duplicate indexing)

### Build Environment Variables
In your Cloudflare Workers Builds / CI configuration, set:
- `PUBLIC_WEB3FORMS_ACCESS_KEY` to your live Web3Forms key (or leave unset during pre-launch so the form stays safely disabled).

### Deploy Steps
1. Build locally or in CI:
   ```sh
   npm run build
   ```
2. Test locally with Wrangler:
   ```sh
   npx wrangler dev
   ```
   Verify `/cities/columbus` returns `200` and `/cities/columbus/` redirects to `/cities/columbus`.
3. Uncomment and confirm the custom domain `routes` entry in `wrangler.toml` for `southernindianaseptic.com`.
4. Add a Cloudflare Redirect Rule sending `www.southernindianaseptic.com/*` to `https://southernindianaseptic.com/$1` (`301`) to prevent `www` duplicate indexing.
5. Deploy:
   ```sh
   npx wrangler deploy
   ```

## Adding a Phase 2 City

City pages are generated from the Astro Content Collection at `src/content/cities/`. To add a Phase 2 city (Bloomington, Seymour, Bedford, Greensburg, Madison, Jeffersonville, New Albany):

1. Verify official sources first (county health department URL, phone, hours, permit rules, installer registration, municipal sewer utility, frost depth from `675 IAC 14-4.4 Table R301.2(1)`, soil notes from USDA NRCS Web Soil Survey, and real highway access).
2. Add the verified sources to `SOURCES.md`.
3. Create one markdown file in `src/content/cities/<slug>.md` matching the schema in `src/content.config.ts`.
4. Optionally add `<slug>` to `nearbyPublishedSlugs` on neighboring city files.
5. Run `npm run build`. Navigation dropdowns, footer links, sitemap, quote form city dropdown, and cross-links update automatically.

## Plugging In a Contractor Partner & Tracking Phone Later

Edit `src/config/site.ts`:
- `trackingPhone`: Set to the live tracking phone number (for example `"(812) 555-0199"`). Once non-empty, `tel:` buttons appear automatically in the header, mobile menu, contact page, footer, and mobile sticky CTA, with `call_click` event tracking enabled.
- `contractorName`: Set the verified partner name.
- `contractorVerified`: Set to `true` only after verifying licensing, county registration, and insurance directly. When `true`, the `"Insured contractor"` item appears automatically in `TrustStrip.astro`.
- `analyticsId`: Optional analytics identifier placeholder when you wire up your chosen analytics snippet.
- `lastReviewed`: Update the `YYYY-MM` review date whenever content or sources are re-checked.

## Adding Licensed Field Photos

Place licensed photos in `public/images/` (ideally with matching `.webp` files). `src/components/FieldPhoto.astro` checks at build time whether the file exists before rendering `<picture>`/`<img>`, so missing photos never create broken image slots. Reference optional city hero photos via the `heroPhoto` field in the city's frontmatter.
