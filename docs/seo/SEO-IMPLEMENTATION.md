# SEO implementation

31 December 2026 · branch `seo/enquiry-growth` · uncommitted, not pushed, not deployed. Reasons are in [SEO-AUDIT.md](SEO-AUDIT.md). None of this guarantees a ranking.

## What changed

| Area | Change | Main files |
|---|---|---|
| Titles and descriptions | Rewritten to match real searches. [Full table](METADATA-BEFORE-AFTER.md) | `data/services.ts`, `data/locations.ts`, `app/locations/[slug]/page.tsx` |
| Fees | One source (`lib/site.ts`), now visible on main area pages, service pages (except corporate wellness) and the FAQ. The contradicting FAQ answer is fixed | `components/sections/FeesStrip.tsx` (new), `data/faqs.ts` |
| Kolkata | Diet packages, thyroid consultation and "is there a clinic?" answered; Bengali meal examples; thyroid listed first. Nothing about kidney care | `data/locations.ts` |
| Lucknow, Pune, Chandigarh/Punjab | Own meal examples, questions and food answer; Punjab cities named, all as online | `data/locations.ts` |
| Borivali, Kharghar, Mira Road, Kandivali West | Borivali meal examples; own questions for the other three | `data/locations.ts` |
| Kandivali vs Kandivali West | The hub is now about family meal plans, so the two no longer chase the same search | `data/locations.ts` |
| Service pages | "What your consultation includes" on PCOS, diabetes, heart, thyroid, weight and gut; new questions about online consultations, prediabetes, PCOD and blood pressure | `data/services.ts` |
| Internal links | Table below | `data/locations.ts`, `app/services/[slug]/page.tsx` |
| Trust | About page: how content is checked, fees, privacy. Article byline. Service pages link to Irika's profile. Stories note that medication changes are the doctor's decision | `app/about/page.tsx`, `app/blog/[slug]/page.tsx` |
| Structured data | Suburbs are places in Mumbai, not cities; About is a `ProfilePage` | `app/locations/[slug]/page.tsx`, `lib/seo.ts` |
| Redirects | Retired cost, food-sensitivity and detox URLs go to the matching page | `lib/legacy-redirects.mjs` |
| Sitemap | Dates match when each group really changed | `app/sitemap.ts` |
| Speed | Area-page photo loads first; smooth scrolling is no longer downloaded on phones; chat loads when opened | `HeroPortrait.tsx`, `SmoothScroll.tsx`, `ChatBot.tsx`, `ChatPanel.tsx` (new) |
| Enquiry bugs | Chat Send button can be tapped; no zoom on iPhone when typing; larger close button and carousel dots | `ChatPanel.tsx`, `StoriesCarousel.tsx` |
| Measurement | Form event only on a valid submission; new `pricing_view`, `pricing_click` and `consultation_click`; footer, chat and 404 links tracked. No personal or health data. Privacy page wording updated to match | `TrackClicks.tsx`, `app/privacy/page.tsx` |
| Diwali popup | Off, as in production | `lib/site.ts` |

No URL was added, removed or renamed, and no dependency was added. The Next.js 16.5.1 upgrade in `package.json` was already in the working tree before this round.

## Internal links (pages linking from their main content)

| Page | Before | After |
|---|--:|--:|
| /pricing | 0 | 50 |
| /locations/lucknow | 2 | 30 |
| /locations/chandigarh | 2 | 30 |
| /locations/jaipur | 2 | 13 |
| /locations/kolkata | 13 | 30 |
| /locations/pune | 13 | 30 |
| /locations/kandivali-west | 59 | 59 |

Service pages used to list 17 areas each and now list 14, so Goregaon, Bhayander, Dahisar, Bandra and Powai dropped from 20–27 linking pages to 4–10, and Andheri West and Kandivali East from 56–57 to 37–38. All stay linked from the areas hub, the homepage and their neighbours.

## How different the area pages are

Share of each page's five-word phrases that do not appear on its closest sibling: Kolkata 49%, Navi Mumbai 46%, Borivali 44%, Chandigarh 42%, Kharghar 41%, Lucknow and Pune 40%. Pages without their own questions, such as Goregaon and Jaipur, are only about 28%. They are the weakest and the first to improve or merge. This is our own rough measure, not a Google threshold.

## Speed (lab)

Lighthouse 13, simulated slow mobile, median of three runs on a local production build. These are lab figures, not what real visitors experience.

| Page | Performance | LCP (target 2.5 s) | Blocking time | CLS (target 0.1) | Accessibility |
|---|---|---|---|---|---|
| /locations/borivali | 86 → 95 | **3.7 → 2.0 s** | 205 → 238 ms | 0 → 0 | 100 → 100 |
| /locations/kolkata | 87 → 96 | **3.7 → 2.0 s** | 200 → 199 ms | 0 → 0 | 100 → 100 |
| /services/pcos-diet | 94 → 96 | 1.0 → 1.0 s | 276 → 233 ms | 0 → 0 | 100 → 100 |
| / | 97 → 94 | 1.3 → 1.2 s | 187 → 285 ms | 0 → 0 | 97 → 100 |

The homepage blocking time looked worse, so old and new code were run alternately, six times each: median 444 ms (old) and 460 ms (new), with single runs of the old code from 319 to 483 ms. That is no measurable change. Differences in blocking time on this machine are mostly noise.

One of three homepage runs reported a colour-contrast warning and the other two didn't. It was not investigated; the moving banner or carousel is a possible cause.

INP can't be measured in the lab. Page weight rose by 5–12 KB because of the added content and a font file that now loads on some pages. Script size fell by 6–7 KB.

## Validation

Run on the final build:

| Check | Result |
|---|---|
| `npm run build` | Pass, 106 static pages |
| `npm run lint`, `npm run typecheck` | Pass, 0 errors |
| `npm run audit:site` | Pass: 99 pages, 62 sitemap URLs, 81 older URLs, 298 redirects. 2 expected warnings (/blog and /resources stay out of the sitemap until their content is reviewed) |
| `npm run check:browser` | Pass: 26 interaction checks, plus layout and console checks at four screen sizes. New checks cover the chat Send button, the form event and the fees event |
| Structured data | 62 pages parsed; 232 questions and answers match the visible text; no broken references |

One interaction check (page transition) failed once while five browsers and an audit ran together. It passed in every later run, including the final one.

Not tested: real phones, screen readers, Google's Rich Results Test (needs the live site) and field Core Web Vitals.

## Needs review

**By Irika (nutrition content):** the meal examples for Borivali, Kolkata, Pune, Lucknow and Chandigarh; the "What your consultation includes" sections; the new service questions. They describe process and ordinary food and make no treatment claims, but they carry Irika's name. Still pending from before: five articles and the balanced-plate guide.

**By the owner (facts):**

1. The fees are current, and the same online and in person.
2. In-person sessions really happen in Mumbai. This also decides Business Profile eligibility.
3. Kidney and cancer support are within Irika's scope.
4. Qualifications and registration. They stay hidden until confirmed, and are the biggest trust gap on the site.
5. Written consent for all four testimonials. One mentions reducing medication by "nearly 70%"; consider removing that line.
6. The updated privacy wording.

## Left undone on purpose

- No page merges, new city pages or new articles. See the [content plan](CONTENT-STRATEGY-90-DAYS.md).
- `public/header-img.jpg` (1.8 MB) appears unused and was left in place.
