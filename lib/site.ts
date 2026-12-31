/**
 * Single source of truth for business facts.
 *
 * Anything that is a factual claim about the practice lives here so it is
 * stated the same way everywhere (pages, structured data, social images).
 * Claims with `confirmed: false` are NOT rendered until the client confirms
 * them — see docs/client-verification.md.
 */

import { formatInr } from "./format"

export const site = {
  name: "Health E Living with Irika Goyal",
  shortName: "Health E Living",
  wordmark: "health e living",
  tagline: "A little more joy on your plate.",
  url: "https://www.healthelivingwithirika.com",
  locale: "en_IN",
  language: "en-IN",
  description:
    "Personalised, food-first nutrition care from clinical dietitian Irika Goyal. Online consultations across India and in-person sessions at a mutually convenient place.",
} as const

export const person = {
  name: "Irika Goyal",
  displayName: "Dt. Irika Goyal",
  firstName: "Irika",
  jobTitle: "Clinical Dietitian & Nutritionist",
  /**
   * Post-nominals as the client signs her own plan documents (the Diwali
   * Detox plan, supplied 2026-11-08). Used only in reviewed-by bylines; the
   * full `qualifications` list below still waits on degree and institution
   * details — see docs/client-verification.md.
   */
  credentials: "MSc, CDE",
} as const

export const contact = {
  /** WhatsApp (bookings and messages). */
  whatsappNumber: "918879043297",
  whatsappDisplay: "+91 88790 43297",
  /** Phone calls. */
  phoneE164: "+919833640891",
  phoneDisplay: "+91 98336 40891",
  email: "health.e.living23@gmail.com",
  hours: "Monday to Saturday, by appointment",
} as const

export const social = {
  linkedin: "https://www.linkedin.com/in/irika-goyal-825183229/",
  instagram: "https://www.instagram.com/health.e.living",
  instagramHandle: "@health.e.living",
} as const

export const serviceArea = {
  inPerson: "Mumbai",
  inPersonNote: "In-person sessions are held at a mutually convenient place, agreed when you book.",
  online: "Online video consultations for clients across India and abroad.",
} as const

interface Claim {
  value: string
  label: string
  /** Only rendered when the client has confirmed the figure in writing. */
  confirmed: boolean
}

export const claims: Record<"experience" | "clients", Claim> = {
  experience: { value: "4+", label: "years of clinical experience", confirmed: false },
  clients: { value: "100+", label: "clients supported", confirmed: false },
}

export function confirmedClaims(): Claim[] {
  return Object.values(claims).filter((c) => c.confirmed)
}

export interface Qualification {
  title: string
  institution: string
  year?: string
}

/**
 * Verified qualifications only. Intentionally empty until the client supplies
 * degree, institution and any registration details. Sections that list
 * qualifications are hidden while this is empty.
 */
export const qualifications: Qualification[] = []

/** Consultation logistics as described in the existing site's FAQ. */
export const consultationFormat = {
  initial: "45–60 minutes",
  followUp: "20–30 minutes",
  cadence: "Often every ten days or so to begin with, then every fortnight once things are settled.",
} as const

export function absoluteUrl(path = "/"): string {
  return new URL(path, site.url).toString()
}

/**
 * Seasonal offer shown on the homepage hero. The price is display-only:
 * booking still happens on WhatsApp, where the pre-filled message names the
 * offer so it can be honoured by hand. Set `active: false` to retire it.
 */
export const diwaliOffer = {
  active: false,
  label: "Diwali special",
  title: "One-time consultation",
  regularPrice: 2000,
  offerPrice: 1000,
  /** Session length for this offer, as given by the client. */
  duration: "30–45 min",
  /** Filmy one-liners that rotate on the card. Keep them light — no health claims. */
  dialogues: [
    "Ab nahi kiya, toh kabhi nahi!",
    "Rishte mein toh hum aapke dietitian lagte hain. Naam hai… Irika!",
    "Bade bade festivals mein, chhoti chhoti portions chalti rehti hain.",
    "Kehte hain dil se chaho toh… aadhi fees mein mil jaata hai.",
    "Mogambo khush hua — fees aadhi, khushi double!",
    "Kaju katli bhi, fitness bhi. Tension nahi lene ka!",
    "Picture abhi baaki hai… pehle plate set karte hain.",
    "Happy Diwali, happier you!",
  ],
} as const

/** Programme fees, as given by the client. Every page that shows a fee reads it from here. */
export const pricingPlans = [
  { id: "1-month", name: "1 month", price: 3500, blurb: "A focused start: build the plan and see how it fits your week." },
  { id: "3-month", name: "3 months", price: 10000, blurb: "Time to settle new habits, with regular follow-ups.", popular: true },
  { id: "6-month", name: "6 months", price: 18000, blurb: "The full journey, for lasting change and steady support." },
] as const

/** The lowest programme fee, for "from ₹…" mentions. */
export const startingFee = formatInr(Math.min(...pricingPlans.map((p) => p.price)))
