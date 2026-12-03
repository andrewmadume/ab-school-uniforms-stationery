# AB School Uniforms & Stationery

Responsive React / TypeScript / Vite storefront for Harare, Zimbabwe. Uses Tailwind CSS, React Router (hash routing for GitHub Pages), and Lucide icons.

## Run

Node 22 or newer. `npm ci`, then `npm run dev`. `npm run build` type-checks and builds `dist/`. `npm run preview` serves the production build.

## Business setup

Edit `src/data.ts`: business contact details and WhatsApp number (international digits only, no plus sign); catalogue products, prices, options, stock and images. All initial catalogue data is explicitly sample data. Illustrative stock photos are not verified business product photos. Replace with owned, accurate product images before treating the catalogue as live inventory. Contact, address, opening hours, social links and map remain labelled placeholders until verified.

Enquiries are generated locally. They are not stored on a server or sent by the forms. Customers can copy them; WhatsApp sharing activates only when a valid configured number exists. No payment processing, fake login or admin dashboard. A future authenticated backend can replace the central catalogue data and add enquiry persistence. No backend credentials are required for this static frontend.

## Deployment

Pushes to `main` run `.github/workflows/deploy.yml`: install locked dependencies, type-check, build, upload Pages artifact and deploy with official GitHub actions. Set repository Settings → Pages → Source to GitHub Actions. Vite base is `/ab-school-uniforms-stationery/`.

Public URL: https://andrewmadume.github.io/ab-school-uniforms-stationery/

Hash routes work without a server rewrite. The sitemap lists the canonical root only because URL fragments are not separate crawlable URLs. Page titles and descriptions update per view, but full route-level search indexing would require pre-rendered pages or a routing/hosting change. Verified LocalBusiness data should be added only after contact/address confirmation.

## Assets

Illustrative photography from Unsplash, served remotely with an accessible local fallback. Replace per-product image URLs with verified business assets. Cart contents are saved locally in the visitor’s browser; no personal enquiry fields are persisted.
