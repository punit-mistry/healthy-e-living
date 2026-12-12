import { isOnlineOnly, locations } from "@/data/locations"
import { services } from "@/data/services"
import FloatingWhatsAppLink from "./FloatingWhatsAppLink"

// Only names cross to the client, not the full service and location data.
const serviceNames = Object.fromEntries(services.map((s) => [s.slug, s.name]))
const locationNames = Object.fromEntries(locations.map((l) => [l.slug, [l.name, isOnlineOnly(l)] as [string, boolean]]))

/**
 * Always-available WhatsApp shortcut. Rendered on the server as a plain link
 * (works without JavaScript); the message adapts to the current page.
 */
export default function FloatingWhatsApp() {
  return <FloatingWhatsAppLink services={serviceNames} locations={locationNames} />
}
