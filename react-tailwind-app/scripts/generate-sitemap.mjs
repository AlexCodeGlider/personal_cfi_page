#!/usr/bin/env node
/**
 * Simple sitemap generator.
 * Reads known static routes and outputs sitemap.xml into /public.
 */
import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

// TODO: replace with your production domain (no trailing slash)
const SITE = process.env.SITE_URL || 'https://example.com';

// Static hash/anchor sections are not separate pages for SEO. Only list root for this one-page site.
// If you had multi-page routes (e.g. /about, /pricing), add them here.
const routes = ['/'];

const lastmod = new Date().toISOString();
const urlset = routes.map(r => `  <url>\n    <loc>${SITE}${r}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>`).join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlset}\n</urlset>\n`;

const outPath = resolve(process.cwd(), 'public', 'sitemap.xml');
await writeFile(outPath, xml, 'utf8');
console.log(`sitemap.xml written -> ${outPath}`);
