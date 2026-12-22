import { cp, readFile, rm, writeFile } from 'node:fs/promises';

const source = new URL('./public/', import.meta.url);
const output = new URL('./dist/', import.meta.url);
const pages = [
  ['index.html', '/'],
  ['services.html', '/services.html'],
  ['process.html', '/process.html'],
  ['verification.html', '/verification.html'],
];

const explicitSite = process.env.SITE_URL?.trim();
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
const configuredSite = explicitSite || (vercelHost && `https://${vercelHost}`);
let origin;
if (configuredSite) {
  const url = new URL(configuredSite);
  const domain = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;
  if (url.protocol !== 'https:' || !domain.test(url.hostname) || url.pathname !== '/' ||
      url.search || url.hash || url.username || url.password || url.port) {
    throw new Error('SITE_URL must be a public HTTPS origin, for example https://www.example.com');
  }
  origin = url.origin;
}

await cp(source, output, { recursive: true });
const sitemapPath = new URL('sitemap.xml', output);
if (!origin) {
  await rm(sitemapPath, { force: true });
  console.info('Static files copied. Set SITE_URL to generate the sitemap and canonical links in a local build.');
} else {
  const siteName = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Career Gap Certificate Solutions',
    alternateName: 'CGC',
    url: `${origin}/`,
  };

  for (const [file, route] of pages) {
    const target = new URL(file, output);
    const html = await readFile(target, 'utf8');
    if (!html.includes('</head>')) throw new Error(`Missing head in ${file}`);
    const canonical = `  <link rel="canonical" href="${origin}${route}">`;
    const schema = route === '/'
      ? `\n  <script type="application/ld+json">${JSON.stringify(siteName)}</script>`
      : '';
    await writeFile(target, html.replace('</head>', `${canonical}${schema}\n</head>`));
  }

  const entries = pages.map(([, route]) => `  <url><loc>${origin}${route}</loc></url>`);
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');
  await writeFile(sitemapPath, sitemap);
  const robots = new URL('robots.txt', output);
  const rules = await readFile(robots, 'utf8');
  await writeFile(robots, `${rules.trimEnd()}\n\nSitemap: ${origin}/sitemap.xml\n`);
}
