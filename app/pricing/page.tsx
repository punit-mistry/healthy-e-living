import type { Metadata } from "next"
import ConsultationSteps from "@/components/sections/ConsultationSteps"
import CtaBand from "@/components/sections/CtaBand"
import PageHero from "@/components/sections/PageHero"
import Pricing from "@/components/sections/Pricing"
import FaqList from "@/components/ui-kit/FaqList"
import JsonLd from "@/components/ui-kit/JsonLd"
import type { Faq } from "@/data/services"
import { formatInr } from "@/lib/format"
import { pageMetadata, webPageJson } from "@/lib/seo"
import { consultationFormat, pricingPlans } from "@/lib/site"
import { waUrl } from "@/lib/whatsapp"

const title = "Dietitian Fees & Diet Plan Packages | Irika Goyal"
const description = `Dietitian consultation fees with Irika Goyal: ${pricingPlans.map((p) => `${p.name} ${formatInr(p.price)}`).join(", ")}. Personalised plan and follow-ups included.`

export const metadata: Metadata = pageMetadata({ title, absoluteTitle: true, description, path: "/pricing" })

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Pricing", path: "/pricing" },
]

const included = [
  "A personalised plan built around your food, routine and health goals",
  "Regular follow-ups to adjust the plan as you progress",
  "Support on WhatsApp between sessions",
  "Online sessions, or in person at a mutually convenient place",
]

const faqs: Faq[] = [
  { question: "Do I have to commit when I message?", answer: "No. Nothing is booked until you've seen the available times and the current fees on WhatsApp and are happy to go ahead." },
  { question: "How long are the sessions, and how often do we meet?", answer: `The first consultation usually takes ${consultationFormat.initial}, and follow-ups ${consultationFormat.followUp}. ${consultationFormat.cadence}` },
  { question: "Which programme length should I choose?", answer: "It depends on your goal and how much support you'd like while you settle into new habits. If you're unsure, describe your goal on WhatsApp and ask; there's no pressure to pick the longest one." },
  { question: "Is a particular result guaranteed?", answer: "No. Everyone's health, routine and starting point differ, so no weight, timeline or medical outcome is promised. What the fee covers is the plan, the follow-ups and the support." },
]

export default function PricingPage() {
  return (
    <>
      <JsonLd data={webPageJson({ path: "/pricing", name: title, description, crumbs })} />

      <PageHero
        crumbs={crumbs}
        eyebrow="Pricing"
        tone="butter"
        title={
          <>
            Clear fees, <span className="em text-green">no surprises</span>.
          </>
        }
        lede="Choose the programme length that suits you. Everyone sees the same numbers before they message."
      />

      <Pricing headingId="pricing-page-title" location="pricing_page" />

      <section aria-labelledby="included-title" className="wrap py-16 sm:py-24">
        <h2 id="included-title" className="text-display-m">
          What&apos;s in every programme
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {included.map((item) => (
            <li key={item} className="rounded-[1.5rem] border-2 border-ink/15 bg-paper p-5 text-ink">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="pricing-steps" className="bg-cream-deep py-16 sm:py-20">
        <div className="wrap">
          <h2 id="pricing-steps" className="text-display-m">
            How it works
          </h2>
          <div className="mt-8">
            <ConsultationSteps />
          </div>
        </div>
      </section>

      <section aria-labelledby="pricing-faq" className="wrap py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.4fr]">
          <h2 id="pricing-faq" className="text-display-m">
            Questions about fees
          </h2>
          <FaqList faqs={faqs} />
        </div>
      </section>

      <CtaBand waHref={waUrl("booking")} location="pricing" secondary={{ href: "/consultation", label: "How consultations work" }} />
    </>
  )
}
