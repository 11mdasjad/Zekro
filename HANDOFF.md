# ZEKRO website

React + TypeScript, Next.js App Router conventions running on Vinext / Cloudflare Workers. The Sites plugin owns deployment configuration. Enquiries persist in Cloudflare D1 through POST /api/enquiries.

## Content

- `lib/content.ts`: product categories, configurations, business contacts and reference gallery.
- `app/`: all pages, metadata, sitemap, robots, enquiry endpoint and custom 404.
- `components/`: shared navigation, product cards, gallery and enquiry form.
- `app/globals.css`: responsive design and reduced-motion support.
- `db/schema.ts` and `drizzle/`: enquiry schema and migration.

Verified against https://zekro.in/ on 28 November 2026: 2003 establishment, Indian Glass and Aluminum Works identity, 50,000 sq. ft. facility, manufacturing divisions, Delhi address and phone number. Product taxonomy comes from the supplied brief. Mission/vision copy is proposed brand wording.

Architectural imagery is reference material, not evidence of ZEKRO installations or facilities. `hero`, `office`, `partitions`, `interior`, and `architecture` images are Unsplash references. `glass`, `windows`, `fabric`, and `upvc` images are references supplied by the user. Replace with approved company photography when available. Supplied references may be visualizations rather than photographs.

## Enquiries

The form validates server-side, checks request origin, rejects oversized payloads, uses a honeypot and de-duplicates retry submissions by UUID. Records are stored in the `enquiries` table; no public read endpoint exposes them. Success is displayed only after storage succeeds. Local QA records are not deployed.

Email notifications and a staff enquiry inbox are not configured. A verified business email and delivery service credentials are needed for email routing. Phone and WhatsApp links use the verified number. A reference is shown after submission, with a WhatsApp handoff option. Before public launch, configure a staff notification/retrieval workflow and a retention policy; add rate limiting for public enquiry traffic.

## Outstanding company material

- Actual factory, machinery, showroom and completed-project photographs/videos.
- Verified project names, scope, location and client permissions.
- Verified technical data, ratings, certifications, warranty terms and genuine brochures.
- Confirmed business email and official social profile URLs.

No invented specifications, credentials, clients, testimonials or downloadable brochures are included. No changes were made to zekro.in or its DNS.

## Local development

`npm run dev` starts the local server. `npm run db:generate` creates future schema migrations. See README.md for local D1 migration commands. `npx tsc --noEmit` verifies types. `node scripts/check-site.mjs` crawls the local pages and checks enquiry validation, successful storage and retry behavior with clearly marked local test records.
