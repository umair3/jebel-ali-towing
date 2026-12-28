import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';

const env = { ...loadEnv(process.env.NODE_ENV || 'production', process.cwd(), ''), ...process.env };
const preview = env.PREVIEW_SITE === 'true';
const phonePattern = /^\+971[1-9]\d{7,8}$/;
let site;

if (env.SITE_URL) {
  const url = new URL(env.SITE_URL);
  if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('SITE_URL must be an HTTPS origin, for example https://your-domain.ae');
  }
  site = url.origin;
}

if (process.argv.includes('build') && !preview) {
  if (!site || !phonePattern.test(env.PUBLIC_PHONE || '') || !phonePattern.test(env.PUBLIC_WHATSAPP || '')) {
    throw new Error('Set SITE_URL, PUBLIC_PHONE and PUBLIC_WHATSAPP before publishing. Use PREVIEW_SITE=true only for a non-indexable preview.');
  }
  if (env.DISPATCH_24_7_CONFIRMED !== 'true') {
    throw new Error('Confirm round-the-clock dispatch by setting DISPATCH_24_7_CONFIRMED=true before publishing the 24/7 site.');
  }
}

export default defineConfig({ site, output: 'static', trailingSlash: 'always' });
