import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(projectDir, 'public');
const content = JSON.parse(await readFile(path.join(projectDir, 'seo-content.json'), 'utf8'));
const files = await readdir(publicDir);
const keyFile = files.find((name) => /^[a-f0-9]{32}\.txt$/i.test(name));

if (!keyFile) {
  throw new Error('IndexNow key file is missing from frontend/public.');
}

const key = keyFile.slice(0, -4);
const keyLocation = `${content.siteUrl}/${keyFile}`;
const sitemap = await readFile(path.join(publicDir, 'sitemap.xml'), 'utf8');
const changedPaths = process.argv.slice(2);
const sitemapUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
const urls = changedPaths.length
  ? changedPaths.map((value) => new URL(value, `${content.siteUrl}/`).href)
  : sitemapUrls;
const allowedHost = new URL(content.siteUrl).host;
if (urls.some((url) => new URL(url).host !== allowedHost)) {
  throw new Error(`Only URLs on ${allowedHost} can be submitted.`);
}
if (!urls.length) throw new Error('No URLs found in sitemap.xml.');

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: new URL(content.siteUrl).host,
    key,
    keyLocation,
    urlList: urls,
  }),
  signal: AbortSignal.timeout(15000),
});

if (!response.ok) {
  const body = await response.text();
  throw new Error(`IndexNow returned ${response.status}: ${body}`);
}

console.log(`IndexNow accepted ${urls.length} URLs for ${new URL(content.siteUrl).host}.`);
