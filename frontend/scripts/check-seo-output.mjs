import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(projectDir, 'dist');
const content = JSON.parse(await readFile(path.join(projectDir, 'seo-content.json'), 'utf8'));
const guideFiles = await Promise.all(content.guides.map((guide) =>
  path.join(distDir, 'guides', guide.slug, 'index.html')));
const files = [path.join(distDir, 'index.html'), path.join(distDir, 'guides', 'index.html'), ...guideFiles];
const errors = [];

for (const file of files) {
  let html;
  try {
    html = await readFile(file, 'utf8');
  } catch {
    errors.push(`Missing built page: ${path.relative(distDir, file)}`);
    continue;
  }
  const title = html.match(/<title>(.*?)<\/title>/is)?.[1] || '';
  const description = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] || '';
  const h1Count = (html.match(/<h1\b/gi) || []).length;
  const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1];
  const jsonLdBlocks = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  const images = [...html.matchAll(/<img\b[^>]*>/gi)].map(([tag]) => tag);

  if (!title || title.length > 60) errors.push(`${path.relative(distDir, file)}: title missing or over 60 characters`);
  if (!description || description.length > 155) errors.push(`${path.relative(distDir, file)}: description missing or over 155 characters`);
  if (h1Count !== 1) errors.push(`${path.relative(distDir, file)}: expected one H1, found ${h1Count}`);
  if (!canonical) errors.push(`${path.relative(distDir, file)}: canonical URL missing`);
  if (!html.includes('<main') || !/<h1\b[^>]*>[\s\S]+?<\/h1>/i.test(html)) errors.push(`${path.relative(distDir, file)}: main text is not present in raw HTML`);
  if (!jsonLdBlocks.length) errors.push(`${path.relative(distDir, file)}: JSON-LD is missing`);
  for (const [, json] of jsonLdBlocks) {
    try { JSON.parse(json); } catch { errors.push(`${path.relative(distDir, file)}: invalid JSON-LD`); }
  }
  for (const image of images) {
    if (!/\balt="[^"]*"/i.test(image)) errors.push(`${path.relative(distDir, file)}: image is missing alt text`);
    if (!/\bwidth="\d+"/i.test(image) || !/\bheight="\d+"/i.test(image)) errors.push(`${path.relative(distDir, file)}: image dimensions are missing`);
  }
}

const sitemap = await readFile(path.join(distDir, 'sitemap.xml'), 'utf8');
const sitemapUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url);
if (sitemapUrls.length !== content.guides.length + 2) errors.push('Sitemap does not include home, the guide hub, and all guides.');
const lastmodValues = [...sitemap.matchAll(/<lastmod>(.*?)<\/lastmod>/g)].map(([, date]) => date);
if (lastmodValues.length !== sitemapUrls.length || lastmodValues.some((date) => !/^\d{4}-\d{2}-\d{2}$/.test(date))) errors.push('Sitemap lastmod dates are missing or invalid.');
if (!sitemap.startsWith('<?xml') || !sitemap.includes('</urlset>')) errors.push('Sitemap XML document is incomplete.');

const llms = await readFile(path.join(distDir, 'llms.txt'), 'utf8');
if (llms.split(/\r?\n/).length > 150) errors.push('llms.txt exceeds 150 lines.');
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`SEO output check passed for ${files.length} raw-HTML pages and ${sitemapUrls.length} sitemap URLs.`);
}
