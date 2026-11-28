# ZEKRO website

React + TypeScript, Next.js App Router conventions running on Vinext / Cloudflare Workers. The Sites plugin owns deployment configuration. The contact form opens a prefilled WhatsApp draft directly. The earlier D1 enquiry endpoint remains available for existing integrations and records.

## Content

- `lib/content.ts`: product categories, configurations, business contacts and reference gallery.
- `app/`: all pages, metadata, sitemap, robots, enquiry endpoint and custom 404.
- `components/`: shared navigation, product cards, gallery and enquiry form.
- `app/globals.css`: responsive design and reduced-motion support.
- `db/schema.ts` and `drizzle/`: enquiry schema and migration.

Verified against https://zekro.in/ on 28 November 2026: 2003 establishment, Indian Glass and Aluminum Works identity, 50,000 sq. ft. facility, manufacturing divisions, Delhi address and phone number. Product taxonomy comes from the supplied brief. Mission/vision copy is proposed brand wording.

Architectural imagery is reference material, not evidence of ZEKRO installations or facilities. `hero`, `office`, `partitions`, `interior`, and `architecture` images are Unsplash references. `glass`, `windows`, `fabric`, and `upvc` images are references supplied by the user. Replace with approved company photography when available. Supplied references may be visualizations rather than photographs.

## Enquiries

The contact form uses browser validation and requires consent, then navigates directly to the verified business WhatsApp chat with name, optional company, phone, email, location, product category, project type and message prefilled. The visitor reviews the draft and taps Send in WhatsApp. It does not call the enquiry API or show a false sent confirmation. Product/type/message query prefills remain supported.

The earlier POST /api/enquiries endpoint and existing D1 records are retained. That endpoint validates server-side, checks request origin, rejects oversized payloads, uses a honeypot and de-duplicates retries by UUID. No public read endpoint exposes records. No staff inbox or email notification is configured.

## Outstanding company material

- Actual factory, machinery, showroom and completed-project photographs/videos.
- Verified project names, scope, location and client permissions.
- Verified technical data, ratings, certifications, warranty terms and genuine brochures.
- Confirmed business email and official social profile URLs.

No invented specifications, credentials, clients, testimonials or downloadable brochures are included. No changes were made to zekro.in or its DNS.

## Local development

`npm run dev` starts the local server. `npm run db:generate` creates future schema migrations. See README.md for local D1 migration commands. `npx tsc --noEmit` verifies types. `node scripts/check-site.mjs` crawls the local pages and checks enquiry validation, successful storage and retry behavior with clearly marked local test records.

## White, gold and red redesign — November 2026

The UI was rebuilt with a white base, warm metallic-gold headings, red calls to action, soft vignettes, dimensional frames and raised cards. Main destinations now use distinct editorial, collection, product, manufacturing, gallery, resources and contact banner compositions. The site remains private.

Additional image references:
- Residence: https://images.unsplash.com/photo-1600585154340-be6161a56a0c
- Living room / sliding openings: https://images.unsplash.com/photo-1600607687939-ce8a6c25118c
- Material detail: https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea
- Glass-processing photograph: Pilkington / Szymon Polanski, https://www.pilkington.com/en/gbl/knowledge-hub-selection/architectural-and-technical-glass-knowledge-hub/learn-about-glass-technology/glass-processing
- Toughened glass reference: https://in.saint-gobain-glass.com/blog/magic-tempered-glass-benefits-applications
- UPVC reference: https://www.kingfisherwindows.co.uk/windows/upvc-flush-casement-windows-bradford-yorkshire/

These are third-party architectural/product references, not claims about ZEKRO project installations, equipment or facility photography. Replace with company-approved assets for a brand-owned portfolio. The earlier rendered window/UPVC references are no longer used.

## Typography update

PayPal Open Regular, Medium and Bold are served locally from public/fonts/, replacing the Google-hosted Manrope import. Font sources: https://www.paypalobjects.com/paypal-ui/fonts/PayPalOpen-{Regular,Medium,Bold}.woff2. Body text is now 18px at the default browser size, buttons and most links are 16px, and headings are roughly 5% larger. Font-size values use rem units so browser text preferences are respected.

## Cinematic header and home banner

The home page uses a rounded, full-width residential photograph with a dark readability gradient, integrated transparent navigation, white/gold typography and pill-shaped quote actions. Scrolling or opening navigation gives the header an opaque white surface. Interior pages retain a white header. Mobile product navigation expands in the menu flow. Reference photograph attribution remains explicit; no client endorsement or completed ZEKRO project is implied.
