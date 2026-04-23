const fs = require('fs');
const path = require('path');

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://melnyk.ovh';
const OUT_DIR = path.join(process.cwd(), 'out');

const slugsFrom = (dir) =>
    fs.readdirSync(path.join(process.cwd(), dir))
        .filter(f => f.endsWith('.md'))
        .map(f => f.replace(/\.md$/, ''));

const blogSlugs = slugsFrom('content/blogs');
const portfolioSlugs = slugsFrom('content/portfolios');

const staticRoutes = ['', '/blogs', '/portfolios', '/contact'];

const urls = [
    ...staticRoutes.map(r => ({ loc: `${SITE_URL}${r}/`, priority: r === '' ? '1.0' : '0.8' })),
    ...blogSlugs.map(s => ({ loc: `${SITE_URL}/blogs/${s}/`, priority: '0.7' })),
    ...portfolioSlugs.map(s => ({ loc: `${SITE_URL}/portfolios/${s}/`, priority: '0.6' })),
];

const today = new Date().toISOString().split('T')[0];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

fs.writeFileSync(path.join(OUT_DIR, 'sitemap.xml'), xml);
console.log(`Sitemap written with ${urls.length} URLs.`);
