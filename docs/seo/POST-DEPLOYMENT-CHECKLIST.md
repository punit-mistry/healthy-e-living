# After deployment

Nothing has been committed, pushed or deployed. These steps start once the owner approves the change.

## Before deploying

- [ ] Irika reads the regional meal examples and the "What your consultation includes" sections (see "Needs review" in [SEO-IMPLEMENTATION.md](SEO-IMPLEMENTATION.md)).
- [ ] The owner confirms the three programme fees are current. They now appear on the area pages, the service pages (except corporate wellness), the FAQ and in search descriptions.
- [ ] Check the Vercel preview on a real iPhone and Android phone: chat, WhatsApp buttons, contact form.

## Same day

- [ ] `npm run audit:site -- https://www.healthelivingwithirika.com`
- [ ] The Diwali popup does **not** appear on the homepage.
- [ ] [Rich Results Test](https://search.google.com/test/rich-results) on the homepage, /about, /locations/kolkata and /services/pcos-diet. Expect breadcrumbs and no errors. FAQ results no longer exist.
- [ ] Search Console → Sitemaps: resubmit `sitemap.xml`.
- [ ] Search Console → URL Inspection → Request indexing, in this order: Borivali, Lucknow, Kharghar, Kandivali West, Mira Road, Andheri, Kolkata, Pune, Chandigarh, PCOS, Diabetes, Heart health, Pricing, Home. There is a daily limit; continue the next day.
- [ ] Add an annotation or note of the deployment date.

## Within two weeks

- [ ] **Google Business Profile.** Only if Irika really meets clients in person in Mumbai: set up a service-area business with the address hidden. An online-only practice isn't eligible. This matters most for "near me" and "in Borivali" searches.
- [ ] Ask real clients for Google reviews, without incentives and without suggesting wording.
- [ ] Vercel → Domains: redirect the bare domain straight to `https://www.` in one hop.
- [ ] Vercel → Analytics: confirm it is on. Custom events (WhatsApp, form, pricing) need a Pro plan.
- [ ] Update Instagram and LinkedIn links to point to the most relevant page.

## If something goes wrong

Use Vercel's instant rollback (see [backup-recovery.md](../backup-recovery.md)). No URL was removed or renamed, so rolling back is safe.
