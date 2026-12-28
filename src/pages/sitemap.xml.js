import { areas, services } from '../data/business.js';

export function GET({ site }) {
  const paths = ['/', '/privacy/', ...areas.map(area => `/areas/${area.slug}/`), ...services.map(service => `/services/${service.slug}/`)];
  const escape = value => value.replace(/[<>&'"]/g, char => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[char]);
  const urls = site ? paths.map(path => `<url><loc>${escape(new URL(path, site).href)}</loc></url>`).join('') : '';
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
}
