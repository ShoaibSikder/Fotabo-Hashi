# Fotabo Hashi SEO handoff

Generated public SEO pages, the sitemap, and `llms.txt` are built from `seo-content.json` by `scripts/generate-seo-assets.mjs`. `npm run build` runs the generator before Vite. Update the page content and `lastUpdated` date together when publishing an editorial change.

## Public page and keyword map

Search Console query data is not available in this repository. These are initial phrases based on site features and visible search results, not verified search-volume estimates.

| URL | Purpose | Main phrase | Related phrases |
| --- | --- | --- | --- |
| `/` | Organization overview and ways to connect | find blood donors in Bangladesh | volunteer blood donation, urgent blood request, blood donation Ashuganj |
| `/guides/` | Help article directory | blood donor help Bangladesh | donor search, blood request, Fotabo Hashi |
| `/guides/find-blood-donors-ashuganj/` | Explain donor directory search | find blood donors in Ashuganj | blood donor in Ashuganj, search blood donors by group, blood donation Bangladesh |
| `/guides/request-blood-on-fotabo-hashi/` | Explain how members submit a request | request blood online Bangladesh | post a blood request, urgent blood request, blood request Ashuganj |
| `/guides/register-as-a-blood-donor/` | Explain member registration | register as a blood donor Bangladesh | volunteer donor registration, blood donor account, blood donation Ashuganj |
| `/guides/update-donor-availability/` | Explain profile availability setting | update blood donor availability | donor availability status, edit donor profile, blood donor directory |
| `/guides/fotabo-hashi-service-area/` | Set accurate geographic expectations | blood donation Ashuganj Brahmanbaria | blood donor Ashuganj, blood donation Brahmanbaria, blood donor Bangladesh |
| `/guides/contact-fotabo-hashi/` | Public contact information | contact Fotabo Hashi | Fotabo Hashi email, Fotabo Hashi Ashuganj, blood donation organization Brahmanbaria |

## Known facts to confirm or add

- A public phone number, if the organization wants calls.
- A complete street address, coordinates, and public opening hours, if these are accurate and suitable to publish.
- Any additional official social profiles.
- Whether people can visit the organization or call it, to determine Google Business Profile eligibility.
- Search Console query data to refine the initial keyword map.

The structured data currently uses the public email, Facebook page, and locality already shown on the site. It does not invent a street address, phone, coordinates, hours, reviews, ratings, prices, or awards.

## After deployment

1. In Google Search Console, add or verify `https://fotabohashi.vercel.app/` (the repository already contains a Google verification HTML file), submit `/sitemap.xml`, and request indexing for the home page. Then run the Rich Results Test and Schema Markup Validator against the live guide URLs.
2. In Bing Webmaster Tools, import the verified property from Search Console and confirm the sitemap.
3. After a deployment that changes public URLs, submit all current sitemap URLs with `npm run indexnow:submit`. To submit only changed paths, pass them explicitly, for example `npm run indexnow:submit -- /guides/find-blood-donors-ashuganj/`. The script sends public URLs to IndexNow; it does not run during build.
4. If the organization is eligible for a Google Business Profile, publish only the confirmed name, address, phone, hours, real photos, and genuine customer reviews.

## First 30 days

- **Days 1-7:** Confirm the sitemap is processed, inspect URL indexing and crawl errors, and request indexing for the homepage and guides.
- **Days 8-14:** Review impressions, clicks, search queries, and indexing status. Correct any title, description, or URL mismatch surfaced by Search Console or Bing.
- **Days 15-30:** Compare impressions and click-through rates by page and query. Update guides only where user questions or product behavior show a real content gap; update `lastUpdated` when the content changes.

Ranking and indexing are controlled by search engines; these changes do not promise a position or traffic result.
