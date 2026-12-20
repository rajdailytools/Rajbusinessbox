import fs from 'fs';
import path from 'path';
import { COUNTRIES } from '../src/data/countries';
import { PUBLISHED_TOOLS, getToolsForCountry } from '../src/data/tools';

const SITE_DOMAIN = 'https://rajbusinessbox.online';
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

// 1. Public core & legal pages
addEntry({ loc: `${SITE_DOMAIN}/`, lastmod: TODAY, changefreq: 'weekly', priority: '1.0' });
addEntry({ loc: `${SITE_DOMAIN}/all-tools`, lastmod: TODAY, changefreq: 'weekly', priority: '0.9' });
addEntry({ loc: `${SITE_DOMAIN}/categories`, lastmod: TODAY, changefreq: 'weekly', priority: '0.9' });
addEntry({ loc: `${SITE_DOMAIN}/countries`, lastmod: TODAY, changefreq: 'weekly', priority: '0.85' });
addEntry({ loc: `${SITE_DOMAIN}/about`, lastmod: TODAY, changefreq: 'monthly', priority: '0.7' });
addEntry({ loc: `${SITE_DOMAIN}/contact`, lastmod: TODAY, changefreq: 'monthly', priority: '0.6' });
addEntry({ loc: `${SITE_DOMAIN}/privacy-policy`, lastmod: TODAY, changefreq: 'yearly', priority: '0.4' });
addEntry({ loc: `${SITE_DOMAIN}/terms-and-conditions`, lastmod: TODAY, changefreq: 'yearly', priority: '0.4' });
addEntry({ loc: `${SITE_DOMAIN}/disclaimer`, lastmod: TODAY, changefreq: 'yearly', priority: '0.4' });

// 2. Country pages (strictly non-empty countries with published tools)
for (const country of COUNTRIES) {
  const countryTools = getToolsForCountry(country.code);
  if (countryTools.length > 0) {
    addEntry({
      loc: `${SITE_DOMAIN}${country.url}`,
      lastmod: TODAY,
      changefreq: 'weekly',
      priority: '0.85',
    });
  }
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
