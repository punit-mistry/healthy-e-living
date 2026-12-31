# SEO audit

31 December 2026 · branch `seo/enquiry-growth` and the live site. Fixes are in [SEO-IMPLEMENTATION.md](SEO-IMPLEMENTATION.md).

**Sources.** Production crawl of all 62 sitemap URLs; `npm run audit:site` on a local production build (99 pages); `npm run check:browser` (real Chrome); Lighthouse mobile lab runs; the Search Console figures supplied by the owner; Google Search Central pages read on the day (listed at the end). No ranking tool or backlink data was available, so nothing here is based on search volume or difficulty.

## Baseline

Search Console, 23–29 December 2026: 704 impressions, 10 clicks, CTR 1.42%, average position 26.2, 126 queries, 44 pages with impressions, 35 of them with no click.

This is seven days in a holiday week. With 10 clicks in total, one click moves a page's CTR by whole percentage points, so it shows where to look, not what is working.

| Page | Impressions | Clicks | Position |
|---|--:|--:|--:|
| /locations/kolkata | 137 | 0 | 41.29 |
| /locations/chandigarh | 47 | 1 | 28.26 |
| /services/pcos-diet | 45 | 0 | 74.96 |
| /locations/borivali | 43 | 0 | 11.91 |
| /locations/mira-road | 33 | 1 | 9.58 |
| /locations/lucknow | 31 | 0 | 8.68 |
| /locations/kharghar | 27 | 0 | 13.78 |
| /locations/kandivali-west | 20 | 0 | 7.40 |
| /locations/andheri | 17 | 0 | 10.53 |
| /services/diabetes-diet | 16 | 0 | 37.81 |
| /locations/pune | 15 | 0 | 14.20 |
| /locations/kandivali | 13 | 0 | 8.92 |
| /locations/malad | 13 | 0 | 11.46 |
| /services/heart-health | 12 | 0 | 69.83 |
| /services/sports-nutrition | 9 | 0 | 9.67 |
| / | 4 | 0 | 6.00 |
| /services/pregnancy-nutrition | 3 | 2 | 7.00 |

The 12 December round is already live, so this data reflects it.

## Public route inventory (before changes)

| Group | Pages | Indexable | In sitemap |
|---|--:|---|---|
| Home, about, consultation, pricing, contact, FAQ | 6 | yes | yes |
| Services hub + services | 21 | yes | yes |
| Areas hub + main areas (17 Mumbai region, 12 online cities) | 30 | yes | yes |
| Sub-areas (e.g. /locations/borivali-west) | 25 | `noindex`, intentional | no |
| Diwali detox, first-consultation checklist | 2 | yes | yes |
| /blog, /resources | 2 | yes | no, intentional while their content awaits review |
| Articles (5), journal categories (4), balanced-plate guide | 10 | `noindex` until reviewed | no |
| Privacy, terms, medical disclaimer | 3 | yes | yes |

Plus 298 retired blog URLs that redirect permanently. Every page is prerendered as static HTML.

## Confirmed issues

| # | Issue | Evidence | Severity |
|---|---|---|---|
| 1 | Chat panel's Send button was covered by the chat toggle | Browser test: 5 of 5 points on phone, 3 of 5 on desktop | High (lost enquiries) |
| 2 | Largest image on area pages was lazy-loaded | Lab LCP 3.7 s on Borivali and Kolkata; target 2.5 s | High |
| 3 | FAQ said "ask on WhatsApp" for fees while prices were published elsewhere | `data/faqs.ts` | High |
| 4 | Diwali popup switched on in this branch but not in production | Deploying would have brought it back | High |
| 5 | Lucknow, Chandigarh and Jaipur had 2 internal links each | Crawl of main-content links | High (Lucknow averages position 8.7) |
| 6 | No page linked to /pricing from its main content | Same crawl: 0 | High |
| 7 | 16 titles over 60 characters, 28 descriptions over 160 | Snapshot | Medium |
| 8 | Titles did not match how people search ("online PCOS dietitian India", "prediabetes", "high blood pressure") | Queries supplied vs titles | Medium |
| 9 | Area pages shared most of their wording | Text comparison between area pages | Medium |
| 10 | `contact_form_submit` was sent on button click, even when the form was invalid | Code | Medium |
| 11 | Suburbs marked up as `City` | JSON-LD | Low |
| 12 | Service and legal pages' `lastmod` out of date | Sitemap vs change history | Low |
| 13 | A few retired URLs went to a loosely related page (cost, food sensitivity, detox) | Redirect rules | Low |
| 14 | Carousel dots smaller than 24 px; chat text field triggers zoom on iPhone | Lighthouse, code | Low |

## Checked and fine

All 62 sitemap URLs return 200, are self-canonical and have one H1. Real 404s. Redirects take one hop (except `http://` + apex, below). HTTPS, robots.txt, `lang`, breadcrumbs and image alt text are correct. No fabricated ratings or addresses in the markup.

## Cannibalisation

| Pair | Finding |
|---|---|
| Kandivali / Kandivali West / East | West had more impressions and a better position. Kept separate: Kandivali is now about whole-family plans, West targets the neighbourhood |
| Andheri / Andheri West | Only Andheri appears in the data supplied. No action; watch |
| Mumbai / home | Both can answer "dietitian in Mumbai". Home is the brand and Mumbai query; /locations/mumbai adds format and areas. /locations no longer uses "Dietitian in Mumbai" in its title |
| Services / areas | Different intent. No conflict seen |

**Possible merges, not performed:** if, after 8–12 weeks, an area page has no impressions of its own and Google shows its parent for the same queries, consider merging it (Andheri West → Andheri, Kandivali East → Kandivali). Needs query-by-page data and the owner's decision.

## Not verifiable from here

- Which query leads to which page (the export listed them separately).
- Field Core Web Vitals. Lab figures are not what Google uses.
- `http://healthelivingwithirika.com` takes two redirects; that is a Vercel Domains setting.

## Google guidance used

- [Search updates](https://developers.google.com/search/updates): FAQ rich results ended in May 2026. Visible FAQs stay; the markup earns no visual result.
- [Local business markup](https://developers.google.com/search/docs/appearance/structured-data/local-business): needs a real address, so the site uses Organization and Person instead.
- [Spam policies](https://developers.google.com/search/docs/essentials/spam-policies): doorway pages and scaled content.
- [Build a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap): `lastmod` must be accurate; `priority` and `changefreq` are ignored.
- [Business Profile eligibility](https://support.google.com/business/answer/13763036): online-only businesses are not eligible.
