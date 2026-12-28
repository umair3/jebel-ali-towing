import { business } from '../data/business.js';

export function GET({ site }) {
  const preview = import.meta.env.PREVIEW_SITE === 'true' || !site || !business.phone || !business.whatsapp;
  return new Response(preview ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nSitemap: ${new URL('/sitemap.xml', site).href}\n`, { headers: { 'Content-Type': 'text/plain' } });
}
