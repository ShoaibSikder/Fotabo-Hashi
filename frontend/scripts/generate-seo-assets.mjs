import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(projectDir, 'public');
const content = JSON.parse(await readFile(path.join(projectDir, 'seo-content.json'), 'utf8'));
const { siteUrl, siteName, lastUpdated, guides } = content;
const shareImage = `${siteUrl}/images/fotabo-hashi-social.png`;

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);
const jsonLd = (value) => JSON.stringify(value).replace(/</g, '\\u003c');
const breadcrumb = (guide) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
    { '@type': 'ListItem', position: 2, name: 'Guides', item: `${siteUrl}/guides/` },
    { '@type': 'ListItem', position: 3, name: guide.title, item: `${siteUrl}/guides/${guide.slug}/` },
  ],
});

const stylesheet = `
:root{font-family:Arial,Helvetica,sans-serif;color:#291919;background:#fffaf8;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;line-height:1.65}.skip{position:absolute;left:-9999px}.skip:focus{left:1rem;top:1rem;background:#fff;padding:.7rem;z-index:5}.site-header{background:#641717;color:white}.bar,.wrap{width:min(100% - 2rem,920px);margin:auto}.bar{min-height:76px;display:flex;align-items:center;justify-content:space-between;gap:1.5rem}.brand{display:inline-flex;align-items:center;gap:.65rem;color:white;text-decoration:none;font-weight:800;font-size:1.15rem}.brand img{width:42px;height:42px;object-fit:contain}.nav{display:flex;gap:1rem;flex-wrap:wrap}.nav a{color:white;font-weight:700;text-underline-offset:4px}.wrap{padding:2.75rem 0 4rem}.crumbs{font-size:.9rem;color:#675858}.crumbs a{color:#8e2222}.crumbs span{padding:0 .45rem}.eyebrow{color:#8e2222;font-weight:800;text-transform:uppercase;letter-spacing:.08em;font-size:.78rem}h1{font-size:clamp(2rem,5vw,3.25rem);line-height:1.12;letter-spacing:-.035em;margin:.75rem 0 1.25rem;color:#361414}h2{line-height:1.25;margin-top:2.2rem;color:#421919}p,li{font-size:1.05rem}.answer{font-size:1.2rem;line-height:1.7;font-weight:600;color:#472b2b}.content{max-width:760px}.content ul{padding-left:1.3rem}.faq{border-top:1px solid #e5d5d1;margin-top:2rem;padding-top:.5rem}.cta{display:inline-flex;background:#8c1f25;color:#fff;padding:.8rem 1.2rem;border-radius:.75rem;text-decoration:none;font-weight:800;margin:1rem 0}.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:1rem;margin-top:2rem}.card{display:block;background:white;border:1px solid #eadbd7;border-radius:1rem;padding:1.2rem;color:inherit;text-decoration:none;box-shadow:0 8px 25px #3614140a}.card:hover{border-color:#a84c4c}.card h2{font-size:1.1rem;margin:.1rem 0 .55rem;color:#641717}.card p{font-size:.95rem;margin:0;color:#5f5050}.date{font-size:.9rem;color:#675858}.site-footer{background:#361414;color:#fff;padding:1.3rem 0}.site-footer .bar{min-height:auto}.site-footer a{color:#fff}.notice{background:#fff0e9;border-left:4px solid #9f252b;padding:1rem 1.1rem;border-radius:.5rem}.notice p{margin:.2rem 0;font-size:.95rem}@media(max-width:560px){.bar{align-items:flex-start;flex-direction:column;padding:1rem 0}.nav{gap:.75rem}.wrap{padding-top:1.8rem}.answer{font-size:1.08rem}}`;

function head({ title, description, url, imageAlt, schema, type = 'article' }) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#641717">
  <meta name="author" content="${escapeHtml(siteName)}">
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="robots" content="index,follow,max-image-preview:large">
  <link rel="canonical" href="${escapeHtml(url)}">
  <link rel="icon" type="image/png" sizes="512x512" href="/images/fotabo-hashi-favicon.png">
  <link rel="stylesheet" href="/seo-guides.css">
  <meta property="og:site_name" content="${escapeHtml(siteName)}">
  <meta property="og:type" content="${type}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${escapeHtml(url)}">
  <meta property="og:image" content="${escapeHtml(shareImage)}">
  <meta property="og:image:secure_url" content="${escapeHtml(shareImage)}">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${escapeHtml(imageAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${escapeHtml(shareImage)}">
  <meta name="twitter:image:alt" content="${escapeHtml(imageAlt)}">
  <title>${escapeHtml(title)}</title>
  <script type="application/ld+json">${jsonLd(schema)}</script>
</head>`;
}

function header() {
  return `<a class="skip" href="#main">Skip to content</a>
<header class="site-header"><div class="bar">
  <a class="brand" href="/"><img src="/images/fotabo-hashi-logo.webp" alt="Fotabo Hashi logo" width="512" height="508"><span>Fotabo Hashi</span></a>
  <nav class="nav" aria-label="Main navigation"><a href="/">Home</a><a href="/guides/">Guides</a><a href="/register/">Join as a donor</a><a href="mailto:fotabohasi@gmail.com">Contact</a></nav>
</div></header>`;
}

function footer() {
  return `<footer class="site-footer"><div class="bar"><span>Fotabo Hashi · Ashuganj, Brahmanbaria, Bangladesh</span><a href="mailto:fotabohasi@gmail.com">fotabohasi@gmail.com</a></div></footer>`;
}

await mkdir(path.join(publicDir, 'guides'), { recursive: true });
await writeFile(path.join(publicDir, 'seo-guides.css'), stylesheet.trimStart(), 'utf8');

const organization = {
  '@type': 'Organization',
  '@id': `${siteUrl}/#organization`,
  name: siteName,
  url: `${siteUrl}/`,
  description: 'A voluntary blood donation and community support organization based in Ashuganj, Brahmanbaria, Bangladesh.',
  logo: { '@type': 'ImageObject', url: `${siteUrl}/images/fotabo-hashi-logo.webp`, width: 512, height: 508 },
  email: 'fotabohasi@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Ashuganj',
    addressRegion: 'Brahmanbaria',
    addressCountry: 'BD',
  },
  sameAs: ['https://www.facebook.com/fotabo.hasi'],
};

const sitemapUrls = [
  { url: `${siteUrl}/`, lastmod: lastUpdated },
  { url: `${siteUrl}/guides/`, lastmod: lastUpdated },
  ...guides.map((guide) => ({ url: `${siteUrl}/guides/${guide.slug}/`, lastmod: guide.lastUpdated || lastUpdated })),
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.map(({ url, lastmod }) => `  <url><loc>${escapeHtml(url)}</loc><lastmod>${lastmod}</lastmod></url>`).join('\n')}\n</urlset>\n`;
await writeFile(path.join(publicDir, 'sitemap.xml'), sitemap, 'utf8');

const llms = `# ${siteName}\n\n> ${siteName} is a voluntary blood donation and community support organization based in Ashuganj, Brahmanbaria, Bangladesh. Its website helps members search a donor directory and share blood requests. Directory listings depend on member information and do not guarantee donor availability.\n\n## Key pages\n\n- [Home](${siteUrl}/): Organization overview and contact details.\n- [Blood donor guides](${siteUrl}/guides/): Practical help for using Fotabo Hashi.\n${guides.map((guide) => `- [${guide.title}](${siteUrl}/guides/${guide.slug}/): ${guide.description}`).join('\n')}\n- [Register](${siteUrl}/register/): Create a member account.\n- [Contact](${siteUrl}/guides/contact-fotabo-hashi/): Public contact information.\n\n## Sitemap\n\n- [XML sitemap](${siteUrl}/sitemap.xml)\n`;
await writeFile(path.join(publicDir, 'llms.txt'), llms, 'utf8');

const guideHubUrl = `${siteUrl}/guides/`;
const guideHubTitle = 'Blood Donor Help and Guides | Fotabo Hashi';
const guideHubDescription = 'Practical guides to searching volunteer blood donors, sharing requests, managing donor profiles, and contacting Fotabo Hashi.';
const hubSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    organization,
    { '@type': 'WebSite', '@id': `${siteUrl}/#website`, url: `${siteUrl}/`, name: siteName, publisher: { '@id': `${siteUrl}/#organization` }, inLanguage: 'en' },
    { '@type': 'WebPage', '@id': `${guideHubUrl}#webpage`, url: guideHubUrl, name: guideHubTitle, description: guideHubDescription, inLanguage: 'en', isPartOf: { '@id': `${siteUrl}/#website` } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Guides', item: guideHubUrl },
    ] },
  ],
};
const hubCards = guides.map((guide) => `<a class="card" href="/guides/${escapeHtml(guide.slug)}/"><h2>${escapeHtml(guide.title)}</h2><p>${escapeHtml(guide.description)}</p></a>`).join('\n');
const hubHtml = `${head({ title: guideHubTitle, description: guideHubDescription, url: guideHubUrl, imageAlt: 'Fotabo Hashi guides for blood donors and members', schema: hubSchema, type: 'website' })}
<body>${header()}<main id="main" class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">›</span><span>Guides</span></nav>
  <p class="eyebrow">Fotabo Hashi help</p><h1>Blood Donor Help and Guides</h1>
  <div class="content"><p class="answer">These guides explain how to use Fotabo Hashi to search the member donor directory, share a blood request, keep a donor profile current, and contact the organization. Donor listings depend on member information and do not confirm availability or medical eligibility.</p></div>
  <section class="cards" aria-label="Fotabo Hashi help articles">${hubCards}</section>
  <p class="notice"><strong>For urgent medical needs:</strong> contact the treating hospital or qualified medical professionals directly. A directory listing or request post cannot guarantee a donor response.</p>
</main>${footer()}</body></html>`;
await writeFile(path.join(publicDir, 'guides', 'index.html'), hubHtml, 'utf8');

for (const guide of guides) {
  const articleUrl = `${siteUrl}/guides/${guide.slug}/`;
  const title = guide.metaTitle || `${guide.title} | ${siteName}`;
  const imageAlt = `${siteName} blood donor information guide`;
  const articleSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      {
        '@type': 'Article',
        '@id': `${articleUrl}#article`,
        headline: guide.title,
        description: guide.description,
        image: [shareImage],
        datePublished: guide.lastUpdated || lastUpdated,
        dateModified: guide.lastUpdated || lastUpdated,
        inLanguage: 'en',
        mainEntityOfPage: articleUrl,
        author: { '@id': `${siteUrl}/#organization` },
        publisher: { '@id': `${siteUrl}/#organization` },
      },
      breadcrumb(guide),
      {
        '@type': 'FAQPage',
        mainEntity: guide.faqs.map(({ question, answer }) => ({
          '@type': 'Question', name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
    ],
  };
  const paragraphs = guide.details.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('\n');
  const faqs = guide.faqs.map(({ question, answer }) => `<section><h3>${escapeHtml(question)}</h3><p>${escapeHtml(answer)}</p></section>`).join('\n');
  const relatedLinks = (guide.relatedGuides || []).map((slug) => {
    const related = guides.find((item) => item.slug === slug);
    return related ? `<li><a href="/guides/${escapeHtml(related.slug)}/">${escapeHtml(related.title)}</a></li>` : '';
  }).join('\n');
  const html = `${head({ title, description: guide.description, url: articleUrl, imageAlt, schema: articleSchema })}
<body>${header()}<main id="main" class="wrap content">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">›</span><a href="/guides/">Guides</a><span aria-hidden="true">›</span><span>${escapeHtml(guide.title)}</span></nav>
  <article>
    <p class="eyebrow">Fotabo Hashi guide</p><h1>${escapeHtml(guide.title)}</h1>
    <p class="answer">${escapeHtml(guide.answer)}</p>
    <p class="date">Last updated: <time datetime="${guide.lastUpdated || lastUpdated}">${guide.lastUpdated || lastUpdated}</time></p>
    <h2>${escapeHtml(guide.subheading)}</h2>
    ${paragraphs}
    <p class="notice"><strong>Important:</strong> Fotabo Hashi helps members connect. It does not confirm donor availability or assess medical eligibility. Contact the hospital or qualified medical staff for urgent care and medical decisions.</p>
    <h2>Frequently asked questions</h2><div class="faq">${faqs}</div>
    <p><a class="cta" href="${escapeHtml(guide.link)}">${escapeHtml(guide.linkText)}</a></p>
    <h2>Related guides</h2><ul>${relatedLinks}</ul>
  </article>
  <p><a href="/guides/">Browse all blood donor guides</a></p>
</main>${footer()}</body></html>`;
  const outputDir = path.join(publicDir, 'guides', guide.slug);
  await mkdir(outputDir, { recursive: true });
  await writeFile(path.join(outputDir, 'index.html'), html, 'utf8');
}

console.log(`Generated ${guides.length} guides, sitemap.xml, and llms.txt.`);
