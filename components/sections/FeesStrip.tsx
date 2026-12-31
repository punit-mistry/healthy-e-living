import Link from "next/link"
import { formatInr } from "@/lib/format"
import { pricingPlans } from "@/lib/site"

/**
 * Compact programme fees for service and area pages, so people comparing
 * dietitians see the cost without leaving the page they landed on.
 * The full cards live on /pricing.
 */
export default function FeesStrip({ title, location }: { title: string; location: string }) {
  return (
    <section aria-labelledby={`fees-${location}`} data-track-view="pricing_view" data-track-location={location} className="wrap py-16 sm:py-20">
      <div className="grid gap-8 rounded-[2rem] bg-butter-soft p-7 sm:p-10 lg:grid-cols-[0.9fr_1.4fr] lg:items-center">
        <div>
          <h2 id={`fees-${location}`} className="text-display-s">
            {title}
          </h2>
          <p className="mt-3 text-ink-soft">
            Every programme includes your personalised plan and follow-ups. Fees are confirmed on WhatsApp before anything is booked.
          </p>
          <Link href="/pricing" data-track="pricing_click" data-track-location={location} className="link-squiggle mt-5 inline-block">
            See what&apos;s included
          </Link>
        </div>
        <dl className="grid gap-3 sm:grid-cols-3">
          {pricingPlans.map((p) => (
            <div key={p.id} className="flex items-baseline justify-between gap-3 rounded-[1.5rem] border-2 border-ink/15 bg-paper px-5 py-4 sm:block">
              <dt className="font-semibold">{p.name}</dt>
              <dd className="font-display text-2xl font-extrabold tracking-[-0.02em] text-green sm:mt-1">{formatInr(p.price)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
