import fs from 'fs';
import path from 'path';
import { BUSINESS_GUIDES } from '../src/data/guides';
import { PUBLISHED_TOOLS } from '../src/data/tools';

const SITE_DOMAIN = 'https://www.rajbusinessbox.online';
const TODAY = new Date().toISOString().slice(0, 10);

interface SitemapEntry {
  loc: string;
  lastmod: string;
  changefreq: 'weekly' | 'monthly' | 'yearly';
  priority: string;
}

const entries: SitemapEntry[] = [];
const seen = new Set<string>();

function addEntry(entry: SitemapEntry) {
  const normalized = entry.loc.trim();
  if (seen.has(normalized)) return;
  seen.add(normalized);
  entries.push({ ...entry, loc: normalized });
}

// 1. Public core, brand, founder, network & legal pages (excludes /saved and standalone /countries)
addEntry({ loc: `${SITE_DOMAIN}/`, lastmod: TODAY, changefreq: 'weekly', priority: '1.0' });
addEntry({ loc: `${SITE_DOMAIN}/all-tools`, lastmod: TODAY, changefreq: 'weekly', priority: '0.9' });
addEntry({ loc: `${SITE_DOMAIN}/categories`, lastmod: TODAY, changefreq: 'weekly', priority: '0.9' });
addEntry({ loc: `${SITE_DOMAIN}/guides/`, lastmod: TODAY, changefreq: 'weekly', priority: '0.9' });
addEntry({ loc: `${SITE_DOMAIN}/about/`, lastmod: TODAY, changefreq: 'monthly', priority: '0.8' });
addEntry({ loc: `${SITE_DOMAIN}/about-founder/`, lastmod: TODAY, changefreq: 'monthly', priority: '0.85' });
addEntry({ loc: `${SITE_DOMAIN}/network`, lastmod: TODAY, changefreq: 'monthly', priority: '0.8' });
addEntry({ loc: `${SITE_DOMAIN}/contact/`, lastmod: TODAY, changefreq: 'monthly', priority: '0.7' });
addEntry({ loc: `${SITE_DOMAIN}/privacy-policy`, lastmod: TODAY, changefreq: 'yearly', priority: '0.4' });
addEntry({ loc: `${SITE_DOMAIN}/terms-and-conditions`, lastmod: TODAY, changefreq: 'yearly', priority: '0.4' });
addEntry({ loc: `${SITE_DOMAIN}/disclaimer`, lastmod: TODAY, changefreq: 'yearly', priority: '0.4' });

// 2. All 32 educational business guide pages
for (const guide of BUSINESS_GUIDES) {
  addEntry({
    loc: `${SITE_DOMAIN}/guides/${guide.slug}/`,
    lastmod: TODAY,
    changefreq: 'monthly',
    priority: '0.8',
  });
}

// 3. Published tool detail pages only (excludes drafts, duplicates, search URLs)
for (const tool of PUBLISHED_TOOLS) {
  addEntry({
    loc: `${SITE_DOMAIN}${tool.url}`,
    lastmod: tool.addedAt || TODAY,
    changefreq: 'monthly',
    priority: tool.featured || tool.popular ? '0.9' : '0.8',
  });
}

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries.map(
    (e) =>
      `  <url><loc>${e.loc}</loc><lastmod>${e.lastmod}</lastmod><changefreq>${e.changefreq}</changefreq><priority>${e.priority}</priority></url>`
  ),
  '</urlset>',
  '',
].join('\n');

const publicDir = path.resolve(process.cwd(), 'public');
const outFile = path.join(publicDir, 'sitemap.xml');
fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(outFile, xml, 'utf-8');

console.log(`Generated sitemap.xml with ${entries.length} published URLs -> ${outFile}`);
