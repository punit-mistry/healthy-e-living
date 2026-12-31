# Monitoring plan

## Rhythm

| When | What |
|---|---|
| Days 1–7 | Search Console → Pages: no new errors. Inspect Borivali, Kolkata and PCOS to see whether Google has the new title |
| Weekly, weeks 2–6 | Table below, last 7 days, only to spot something broken |
| Day 28 | First real comparison: 28 days after vs the 28 days before |
| Days 60 and 90 | Decide on merges, new content and titles |

Compare 28 days with 28 days. The baseline week was 23–29 December, with 10 clicks, so week-on-week percentages mean very little.

## What to record

| Page | Baseline impressions (7 days) | Baseline position | Day 28 | Day 60 | Day 90 | WhatsApp clicks |
|---|--:|--:|---|---|---|---|
| /locations/borivali | 43 | 11.91 | | | | |
| /locations/lucknow | 31 | 8.68 | | | | |
| /locations/kharghar | 27 | 13.78 | | | | |
| /locations/kandivali-west | 20 | 7.40 | | | | |
| /locations/mira-road | 33 | 9.58 | | | | |
| /locations/andheri | 17 | 10.53 | | | | |
| /locations/pune | 15 | 14.20 | | | | |
| /locations/kolkata | 137 | 41.29 | | | | |
| /locations/chandigarh | 47 | 28.26 | | | | |
| /services/pcos-diet | 45 | 74.96 | | | | |
| /services/diabetes-diet | 16 | 37.81 | | | | |
| /services/heart-health | 12 | 69.83 | | | | |
| /services/pregnancy-nutrition | 3 | 7.00 | | | | |
| /services/sports-nutrition | 9 | 9.67 | | | | |

## Search Console steps

1. Performance → Search results → last 28 days → Compare → previous period.
2. **Pages tab, click a page, then Queries.** This gives the query-to-page link missing from the first export. Do it for the pages above and update [KEYWORD-MAPPING.md](KEYWORD-MAPPING.md).
3. Query filter "kandivali", then the Pages tab: if two pages swap places for the same query, that is cannibalisation. Repeat for "andheri" and "mumbai".
4. Filter by Device → Mobile.
5. Experience → Core Web Vitals → Mobile. A small site may show "not enough data".

## Reading the result

| Pattern | Likely meaning | Action |
|---|---|---|
| Position holds, CTR stays at 0 with 100+ impressions | Title or description isn't chosen, or the map takes the clicks | Look at the live results page, then change one title at a time |
| Impressions rise, position falls | Showing for more, wider searches | Usually fine; check the queries |
| Position falls for 4+ weeks on one page | Real decline | Compare the page with those above it |
| Clicks rise, WhatsApp clicks don't | Page doesn't answer the visitor's question | Check fees, format and first screen |
| "Crawled – currently not indexed" on several area pages | Google sees them as too similar | Add real local content or merge; don't add more pages |

Leave a changed title alone for at least four weeks before judging it.

## Events

See [analytics.md](../analytics.md). The main measure is `whatsapp_click` by page. Ask every new client "How did you find me?", because a click is not a booking.
