import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import ArtIcon from "@/components/brand/ArtIcon"
import ConsultationSteps from "@/components/sections/ConsultationSteps"
import CtaBand from "@/components/sections/CtaBand"
import FeesStrip from "@/components/sections/FeesStrip"
import HeroPortrait from "@/components/sections/HeroPortrait"
import PageHero from "@/components/sections/PageHero"
import FaqList from "@/components/ui-kit/FaqList"
import JsonLd from "@/components/ui-kit/JsonLd"
import WhatsAppIcon from "@/components/ui-kit/WhatsAppIcon"
import { getLocationBySlug, getNearbyLocations, isOnlineOnly, isWithinMumbai, locations, type LocationInfo } from "@/data/locations"
import { getServiceBySlug } from "@/data/services"
import { faqEntities, ids, pageMetadata, webPageJson } from "@/lib/seo"
import { formatInr } from "@/lib/format"
import { absoluteUrl, consultationFormat, contact, pricingPlans, serviceArea, startingFee } from "@/lib/site"
import { waUrlForLocation } from "@/lib/whatsapp"

interface Props {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }))
}

/** Titles are complete as written: Google shows the site name separately, so no suffix is added. */
function copyFor(location: LocationInfo) {
  const { name, local } = location
  if (isOnlineOnly(location)) {
    return {
      title: local?.title ?? `Online Dietitian & Nutritionist in ${name} | Irika Goyal`,
      h1: `Your online dietitian in ${name}`,
      description: local?.description ?? `Online dietitian in ${name}: video consultations and food-first plans with Irika Goyal. Programmes from ${startingFee}. Book on WhatsApp.`,
      lede: `Personalised nutrition care over video, from anywhere in ${name}. The same assessment, planning and follow-ups as in person — without the travel.`,
      eyebrow: "Online across India",
    }
  }
  if (location.slug === "mumbai") {
    return {
      title: local?.title ?? "Dietitian & Nutritionist in Mumbai | Irika Goyal",
      h1: "A dietitian for Mumbai life — online, or in person",
      description:
        `Clinical dietitian Irika Goyal in Mumbai, in person or online: weight, PCOS, diabetes, gut health and more. Programmes from ${startingFee}.`,
      lede: `${serviceArea.inPersonNote} Prefer not to travel? Online consultations give you the same personalised care from home or the office.`,
      eyebrow: "Mumbai",
    }
  }
  // Keyword-led ("in") only within Mumbai's city limits, where in-person
  // sessions happen; Thane and Raigad areas keep "for".
  const within = isWithinMumbai(location)
  return {
    title: local?.title ?? `Dietitian & Nutritionist ${within ? "in" : "for"} ${name} | Irika Goyal`,
    h1: within ? `Your dietitian in ${name}, online or in person` : `A dietitian for ${name}`,
    description:
      local?.description ??
      `Dietitian ${within ? "in" : "for"} ${name}: meet Irika Goyal online or in person at a mutually convenient place. Programmes from ${startingFee}. Book on WhatsApp.`,
    lede: `Talk online from home in ${name}, or meet in person at a mutually convenient place, agreed when you book.`,
    eyebrow: location.district === "Thane" || location.district === "Raigad" ? "Mumbai region" : "Mumbai",
  }
}

/** Programme fees from lib/site, so this answer can never drift from the pricing page. */
const feesFaq = {
  question: "How much does it cost?",
  answer: `Programmes are ${pricingPlans.map((p) => `${formatInr(p.price)} for ${p.name}`).join(", ")}, each with your personalised plan and follow-ups. Fees are confirmed on WhatsApp before anything is booked.`,
}

function faqsFor(location: LocationInfo) {
  const { name } = location
  const local = location.local?.faqs ?? []
  if (isOnlineOnly(location)) {
    return [
      ...local,
      { question: `Can I consult a dietitian online from ${name}?`, answer: `Yes. Consultations happen over video, so you can join from home or work in ${name}. Your plan is shared digitally, and follow-ups happen online too.` },
      { question: "Which time zone are sessions in?", answer: `Sessions are scheduled in Indian Standard Time (IST), ${contact.hours}. You'll be offered slots to choose from when you message.` },
      { question: "Will the plan suit my local food?", answer: location.local?.foodAnswer ?? `Yes. Plans are built around what you actually eat — including the dishes you cook at home in ${name}, eating out and festivals.` },
      { ...feesFaq, question: location.local?.feesQuestion ?? feesFaq.question },
    ]
  }
  return [
    ...local,
    { question: `Do you offer in-person consultations near ${name}?`, answer: `In-person sessions are held at a mutually convenient place, agreed when you book. Many people in ${name} also choose online sessions to save travel time.` },
    { question: "How long is the first consultation?", answer: `Usually ${consultationFormat.initial}, online or in person. Follow-ups usually take ${consultationFormat.followUp}.` },
    { question: "How do I book?", answer: "Send a WhatsApp message with a line about what you'd like help with. You'll get available times and current fees before anything is booked." },
    feesFaq,
  ]
}

/** Suburbs are places within Mumbai; everything else here is a city (or satellite town) in India. */
function areaServedFor(location: LocationInfo) {
  const india = { "@type": "Country", name: "India" }
  if (isWithinMumbai(location) && location.slug !== "mumbai") {
    return { "@type": "Place", name: location.name, containedInPlace: { "@type": "City", name: "Mumbai", containedInPlace: india } }
  }
  return { "@type": "City", name: location.name, containedInPlace: india }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const location = getLocationBySlug(slug)
  if (!location) return {}
  const copy = copyFor(location)
  return pageMetadata({ title: copy.title, absoluteTitle: true, description: copy.description, path: `/locations/${slug}`, noindex: !location.indexable })
}

const DEFAULT_SERVICES = ["weight-loss", "pcos-diet", "diabetes-diet", "thyroid-diet", "gut-health", "pregnancy-nutrition", "heart-health", "sports-nutrition"]

function featuredServices(location: LocationInfo) {
  return (location.local?.services ?? DEFAULT_SERVICES).map(getServiceBySlug).filter((s) => s !== undefined)
}

export default async function LocationPage({ params }: Props) {
  const { slug } = await params
  const location = getLocationBySlug(slug)
  if (!location) notFound()
  const copy = copyFor(location)
  const online = isOnlineOnly(location)
  const parent = location.parent ? getLocationBySlug(location.parent) : undefined
  const nearby = getNearbyLocations(location)
  const faqs = faqsFor(location)
  const popular = featuredServices(location)
  const path = `/locations/${slug}`
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Areas we serve", path: "/locations" },
    { name: location.name, path },
  ]
  const wa = waUrlForLocation(location.name, online)

  return (
    <>
      <JsonLd
        data={webPageJson({
          path,
          name: copy.title,
          description: copy.description,
          crumbs,
          extra: [
            {
              "@type": "Service",
              "@id": `${absoluteUrl(path)}#service`,
              name: `${online ? "Online nutrition consultations" : "Nutrition consultations"} for ${location.name}`,
              serviceType: "Nutrition counselling",
              provider: { "@id": ids.organization },
              areaServed: areaServedFor(location),
              availableChannel: [
                { "@type": "ServiceChannel", name: "Online video consultation", serviceUrl: absoluteUrl("/services/online-consultation") },
                ...(online ? [] : [{ "@type": "ServiceChannel", name: "In-person consultation at a mutually convenient place", serviceUrl: absoluteUrl("/services/offline-consultation") }]),
              ],
            },
            ...(location.indexable ? [{ "@type": "FAQPage", "@id": `${absoluteUrl(path)}#faq`, mainEntity: faqEntities(faqs) }] : []),
          ],
        })}
      />

      <PageHero crumbs={crumbs} eyebrow={copy.eyebrow} title={copy.h1} lede={copy.lede} aside={<HeroPortrait context={location.name} />}>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={wa} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-location={`location_${slug}`} className="btn btn-primary">
            <WhatsAppIcon className="h-5 w-5" />
            {online ? "Book an online consultation" : "Ask about a consultation"}
          </a>
          <Link href="/consultation" data-track="consultation_click" data-track-location={`location_${slug}`} className="btn btn-ghost">
            How it works
          </Link>
        </div>
        <p className="mt-4 text-sm text-ink-soft">
          Or call{" "}
          <a href={`tel:${contact.phoneE164}`} data-track="phone_click" data-track-location={`location_${slug}`} className="font-semibold text-ink underline underline-offset-4">
            {contact.phoneDisplay}
          </a>{" "}
          · {contact.hours}
        </p>
        {parent && (
          <p className="mt-6 text-ink-soft">
            Part of{" "}
            <Link href={`/locations/${parent.slug}`} className="font-semibold text-green underline underline-offset-4">
              {parent.name}
            </Link>
            {" "}— see the {parent.name} page for local tips.
          </p>
        )}
      </PageHero>

      {location.local && (
        <section aria-labelledby="local-title" className="bg-green py-16 text-cream sm:py-24">
          <div className="wrap">
            <p className="hand text-3xl text-butter">eating well in {location.name}</p>
            <h2 id="local-title" className="mt-2 max-w-3xl text-display-m">
              A plan that understands how {location.name} eats
            </h2>
            <p className="mt-5 max-w-2xl text-lg text-cream/85">{location.local.intro}</p>
            <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {location.local.tips.map((t) => (
                <li key={t.title} className="reveal">
                  <h3 className="text-display-s text-butter">{t.title}</h3>
                  <p className="mt-2 text-lg text-cream/85">{t.body}</p>
                </li>
              ))}
            </ul>
            {location.local.neighbourhoods && (
              <div className="mt-14 border-t border-cream/25 pt-10">
                <h3 className="text-display-s text-butter">Areas in and around {location.name}</h3>
                <p className="mt-2 max-w-2xl text-cream/85">
                  {online
                    ? "Every session is over video, so the plan and follow-ups are the same wherever you are."
                    : "Online sessions work from anywhere here; in-person sessions are at a mutually convenient place, agreed when you book."}
                </p>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  {location.local.neighbourhoods.map((g) => (
                    <div key={g.label}>
                      <h4 className="font-display text-lg font-bold">{g.label}</h4>
                      <p className="mt-1 text-cream/85">{g.places.join(" · ")}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {location.local?.meals && (
        <section aria-labelledby="meals-title" className="wrap pt-16 sm:pt-20">
          <h2 id="meals-title" className="text-display-m">
            Everyday {location.name} meals a plan can start from
          </h2>
          <p className="mt-3 max-w-2xl text-ink-soft">
            Food ideas, not a prescription: your own portions and choices are worked out with you, around your health, medicines and appetite.
          </p>
          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            {location.local.meals.map((m) => (
              <div key={m.when} className="rounded-[1.5rem] border-2 border-ink/15 bg-paper p-6">
                <dt className="font-display text-lg font-bold text-green">{m.when}</dt>
                <dd className="mt-1 text-ink-soft">{m.ideas}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section aria-labelledby="ways-title" className="wrap py-16 sm:py-20">
        <h2 id="ways-title" className="text-display-m">
          {online ? "How online consultations work" : "Two ways to work together"}
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Link href="/services/online-consultation" className="group flex gap-5 rounded-[2rem] bg-butter-soft p-7 transition-transform hover:-translate-y-1">
            <ArtIcon name="screen" tone={1} className="h-16 w-16 flex-none" />
            <span>
              <span className="block font-display text-2xl font-bold group-hover:text-green">Online</span>
              <span className="mt-1 block text-ink-soft">Video consultations from {location.name} or anywhere else. Plans shared digitally, follow-ups online.</span>
            </span>
          </Link>
          {online ? (
            <div className="flex gap-5 rounded-[2rem] bg-mint p-7">
              <ArtIcon name="pin" tone={0} className="h-16 w-16 flex-none" />
              <span>
                <span className="block font-display text-2xl font-bold">Visiting Mumbai?</span>
                <span className="mt-1 block text-ink-soft">In-person sessions are held at a mutually convenient place, so you can meet face to face.</span>
              </span>
            </div>
          ) : (
            <Link href="/services/offline-consultation" className="group flex gap-5 rounded-[2rem] bg-mint p-7 transition-transform hover:-translate-y-1">
              <ArtIcon name="pin" tone={0} className="h-16 w-16 flex-none" />
              <span>
                <span className="block font-display text-2xl font-bold group-hover:text-green">In person, at a mutually convenient place</span>
                <span className="mt-1 block text-ink-soft">Face-to-face sessions. The exact location is shared when you book.</span>
              </span>
            </Link>
          )}
        </div>
      </section>

      <section aria-labelledby="popular-title" className="wrap pb-16 sm:pb-20">
        <h2 id="popular-title" className="text-display-m">
          {online ? `Online nutrition support for ${location.name}` : `Nutrition support in ${location.name}`}
        </h2>
        <p className="mt-3 max-w-2xl text-ink-soft">Common reasons people get in touch:</p>
        <ul className="mt-8 grid gap-x-8 border-t-2 border-ink sm:grid-cols-2">
          {popular.map((s, i) => (
            <li key={s.slug} className="border-b-2 border-ink">
              <Link href={`/services/${s.slug}`} className="group flex items-center gap-4 py-4">
                <ArtIcon name={s.art} tone={i} className="h-12 w-12 flex-none" />
                <div>
                  <h3 className="block font-display text-xl font-bold group-hover:text-green">{s.name}</h3>
                  <span className="text-sm text-ink-soft">{s.summary}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/services" className="link-squiggle mt-8 inline-block">
          See all services
        </Link>
      </section>

      {location.indexable && (
        <>
          {/* Shared copy, so only on pages with enough of their own; the rest link to /consultation. */}
          {location.local?.faqs && (
            <section aria-labelledby="loc-steps" className="bg-cream-deep py-16 sm:py-20">
              <div className="wrap">
                <h2 id="loc-steps" className="text-display-m">
                  From first message to follow-up
                </h2>
                <div className="mt-8">
                  <ConsultationSteps online={online} />
                </div>
              </div>
            </section>
          )}
          <FeesStrip title={online ? "Online consultation packages and fees" : "Consultation packages and fees"} location={`location_${slug}`} />
        </>
      )}

      <section aria-labelledby="loc-faq" className="bg-paper py-16 sm:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.4fr]">
          <h2 id="loc-faq" className="text-display-m">
            Questions from {location.name}
          </h2>
          <FaqList faqs={faqs} />
        </div>
      </section>

      {nearby.length > 0 && (
        <section aria-labelledby="nearby-title" className="wrap pt-16">
          <h2 id="nearby-title" className="text-display-s">
            {online ? "Other cities" : "Nearby areas"}
          </h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {nearby.map((n) => (
              <li key={n.slug}>
                <Link href={`/locations/${n.slug}`} className="chip">
                  {n.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/locations" className="chip">
                All areas →
              </Link>
            </li>
          </ul>
        </section>
      )}

      <CtaBand
        waHref={wa}
        location={`location_${slug}`}
        title={
          <>
            Looking for a dietitian {online ? "online from" : "in"} <span className="em">{location.name}</span>?
          </>
        }
      />
    </>
  )
}
