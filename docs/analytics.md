# Analytics and measurement

## What's installed

**Vercel Web Analytics** (already used by the previous site, via `<Analytics />` in `app/layout.tsx`). It's cookieless, aggregate-only and served from the site's own domain, so no cookie banner is needed for it. Google Analytics is **not** installed and isn't needed for a site this size.

> ⚠️ **Check once:** Vercel → Project → **Analytics** tab → make sure Web Analytics is **enabled**. If it isn't, the script at `/_vercel/insights/script.js` returns 404 and no data is collected (it fails silently; the site keeps working).

## Events sent (privacy-safe)

`components/site/TrackClicks.tsx` sends an event for clicks on `data-track` elements, submissions of `data-track-submit` forms, and the first time a `data-track-view` section is seen on a page. **Only the event name, a location label and the page path are sent — never form contents, names, phone numbers or health information.**

| Event | Fired when | `location` values (examples) |
|-------|-----------|------------------------------|
| `whatsapp_click` | Any WhatsApp button or link | `header`, `home_hero`, `floating_button` (other pages), `floating_service_<slug>` / `floating_location_<slug>` (floating button on a service or area page), `footer`, `service_pcos-diet`, `location_borivali`, `cta_home`, `contact_methods`, `chat`, `not_found` |
| `contact_form_submit` | Contact or enquiry form submitted with valid fields (once per submission; never on an invalid form) | `contact_page` |
| `pricing_view` | A fees section is at least half visible (once per page view) | `service_pcos-diet`, `location_kolkata` |
| `pricing_click` | Link to the pricing page | `home_faq`, `service_pcos-diet`, `location_kolkata` |
| `consultation_click` | "How it works" in a service or area hero | `service_pcos-diet`, `location_borivali` |
| `phone_click` | Phone number tapped | `contact_methods`, `location_borivali`, `service_pcos-diet` (call link under each area/service hero), `footer`, `chat` |
| `email_click` | Email tapped | `contact_methods`, `footer`, `chat`, `cta_home` |
| `instagram_click` | Instagram section | `instagram_section`, `instagram_photo` |
| `whatsapp_click` (Diwali; popup off since Dec 2026) | "Book Your Consultation" in the Diwali offer popup | `diwali_modal` |
| `diwali_offer_open` | "Diwali offer" pill tapped to reopen the popup | `offer_pill` |
| `diwali_dialogue` | 🎬 clapperboard tapped for the next filmy line | `diwali_modal` |

> Custom events require a Vercel **Pro** (or Enterprise) plan. On the free Hobby plan, page views are still counted but these events are silently ignored. Nothing breaks either way.

## What to look at (monthly)

1. **Visitors and top pages** — which services and location pages people actually visit.
2. **`whatsapp_click` by location** — which pages and buttons start conversations. That's the business's real conversion.
3. **Referrers** — Google, Instagram, direct, and any sites linking in (see `backlink-strategy.md`).
4. **Search Console → Performance** for search queries; Vercel doesn't show those (see `google-search-console.md`, Step 7).

A WhatsApp click isn't a booking. To measure real outcomes, ask new clients "How did you find me?" and keep a simple tally alongside the analytics.

## Rules for adding anything else

- Don't add trackers (Meta Pixel, Hotjar, Google Analytics) without the client's approval, a privacy-policy update and, where required, a consent banner.
- Never send personal or health information to any analytics tool.
- Any new third-party script also needs a Content-Security-Policy update in `next.config.mjs`. Otherwise it will be blocked, by design.
