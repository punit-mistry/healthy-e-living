import { formatInr } from "./format"
import { contact, diwaliOffer } from "./site"

const messages = {
  diwali: `Hi Irika! I'd like to book the Diwali special ${diwaliOffer.title.toLowerCase()} at ${formatInr(diwaliOffer.offerPrice)}. Could you share available slots?`,
  diwaliDetox: "Hi Irika! I followed your 5-day Diwali Detox plan and I'd like a plan made for me. Could you share how a consultation works?",
  default: "Hi Irika! I'd like to know more about your nutrition consultations.",
  booking: "Hi Irika! I'd like to talk about my goals and book a consultation. Could you share available slots and fees?",
  discuss: "Hi Irika! I'd like to discuss my health needs. Could you tell me how a consultation works?",
  online: "Hi Irika! I'm interested in an online consultation. Could you share how it works and the fees?",
  inPerson: "Hi Irika! I'd like an in-person consultation at a mutually convenient place. Could you share available slots and fees?",
  corporate: "Hi Irika! I'd like to discuss a corporate wellness session for our team.",
} as const

export type WhatsAppIntent = keyof typeof messages

export function waUrl(intent: WhatsAppIntent = "default"): string {
  return waUrlWithText(messages[intent])
}

export function waUrlForService(serviceName: string): string {
  return waUrlWithText(waTextForService(serviceName))
}

/** Pre-filled text for someone arriving from an area page — names the area so replies can be local. */
export function waTextForLocation(areaName: string, online: boolean): string {
  return `Hi Irika! I'm based in ${areaName} and I'd like to know more about ${online ? "an online" : "a"} nutrition consultation.`
}

export function waUrlForLocation(areaName: string, online: boolean): string {
  return waUrlWithText(waTextForLocation(areaName, online))
}

export function waTextForService(serviceName: string): string {
  return `Hi Irika! I'm interested in nutrition support for ${serviceName.toLowerCase()}. Could you share how you can help and the fees?`
}

export function waUrlWithText(text: string): string {
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(text)}`
}
