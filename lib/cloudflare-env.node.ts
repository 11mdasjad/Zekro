// Next.js/Vercel has no Cloudflare D1 or R2 bindings. The legacy enquiry
// endpoint already returns 503 when DB is unavailable. The active enquiry
// form goes directly to WhatsApp and does not depend on this endpoint.
export const env: Cloudflare.Env = {};
