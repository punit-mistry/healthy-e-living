"use client"

import { usePathname } from "next/navigation"
import WhatsAppIcon from "@/components/ui-kit/WhatsAppIcon"
import { waTextForLocation, waTextForService, waUrl, waUrlWithText } from "@/lib/whatsapp"

interface Props {
  /** Service slug → service name. */
  services: Record<string, string>
  /** Location slug → [area name, online only]. */
  locations: Record<string, [string, boolean]>
}

/**
 * The floating WhatsApp shortcut, with a pre-filled message that matches the
 * page it was tapped on ("I'm based in Borivali…", "…support for PCOS"), the
 * same text the page's own buttons use. Visitors don't have to type an
 * opening line, and Irika can see where the enquiry came from.
 */
export default function FloatingWhatsAppLink({ services, locations }: Props) {
  const pathname = usePathname() ?? "/"
  const [, section, slug] = pathname.split("/")
  let href = waUrl("default")
  let context = "floating_button"
  if (section === "services" && slug && services[slug]) {
    href = waUrlWithText(waTextForService(services[slug]))
    context = `floating_service_${slug}`
  } else if (section === "locations" && slug && locations[slug]) {
    const [name, online] = locations[slug]
    href = waUrlWithText(waTextForLocation(name, online))
    context = `floating_location_${slug}`
  } else if (section === "diwali-detox") {
    href = waUrl("diwaliDetox")
  } else if (section === "pricing" || section === "consultation") {
    href = waUrl("booking")
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-track="whatsapp_click"
      data-track-location={context}
      className="no-print fixed bottom-4 right-4 z-40 inline-flex h-14 items-center gap-2 rounded-full bg-green pl-4 pr-5 font-bold text-cream shadow-[0_3px_0_0_var(--color-green-deep),0_14px_30px_-12px_rgb(37_45_39/0.55)] transition-transform duration-200 hover:-translate-y-0.5 sm:bottom-6 sm:right-6"
    >
      <WhatsAppIcon className="h-6 w-6" />
      <span>
        Ask Irika<span className="hidden sm:inline"> on WhatsApp</span>
      </span>
    </a>
  )
}
