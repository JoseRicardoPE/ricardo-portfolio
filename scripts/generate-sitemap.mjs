import { writeFile } from 'node:fs/promises';

const SITE_URL = 'https://portfolioricardo.com';
const API_URL = process.env.SITEMAP_API_URL ?? 'http://localhost:3000';
const staticRoutes = ['/', '/about', '/contact', '/projects'];

async function generateSitemap() {
  const response = await fetch(`${API_URL}/api/projects`);

  if (!response.ok) {
    throw new Error(`Failed to fetch projects: ${response.status}`);
  }

  const result = await response.json();

  if (!Array.isArray(result.data)) {
    throw new Error('Invalid API response: expected data array');
  }

  const projectRoutes = result.data.map((project) => {
    if (typeof project.slug !== 'string' || !project.slug.trim()) {
      throw new Error(`Invalid project slug in API response`);
    }
    return `/projects/${encodeURIComponent(project.slug)}`;
  });

  const routes = [...new Set([...staticRoutes, ...projectRoutes])];

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...routes.map(
      (route) => `    <url>
        <loc>${SITE_URL}${route}</loc>
    </url>`,
    ),
    '</urlset>',
  ].join('\n');

  await writeFile(new URL('../public/sitemap.xml', import.meta.url), xml, 'utf-8');
  console.log(`Sitemap generated successfully: ${routes.length} URLs`);
}

generateSitemap().catch((error) => {
  console.error('Sitemap generation failed:', error);
  process.exitCode = 1;
});
