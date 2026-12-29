/**
 * Writes public/sitemap.xml before each build: static pages plus every
 * published blog post read from Supabase (public views, anon key).
 * If Supabase is unreachable, the sitemap keeps the static pages only.
 */
import { writeFileSync } from 'node:fs';

const SITE = 'https://www.enzobagneris.fr';
const STATIC = ['/', '/services', '/portfolio', '/blog', '/about', '/mentions-legales'];

async function blogPaths() {
  const url = process.env.PUBLIC_SUPABASE_URL;
  const key = process.env.PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return [];
  try {
    const res = await fetch(`${url}/rest/v1/v_blog_posts?select=slug`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const rows = await res.json();
    return rows.map((r) => `/blog/${encodeURIComponent(r.slug)}`);
  } catch (err) {
    console.warn(`[sitemap] blog posts skipped: ${err.message}`);
    return [];
  }
}

const paths = [...STATIC, ...(await blogPaths())];
const today = new Date().toISOString().slice(0, 10);
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${SITE}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;
writeFileSync(new URL('../public/sitemap.xml', import.meta.url), xml);
console.log(`[sitemap] ${paths.length} URLs`);
