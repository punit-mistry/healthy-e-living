"use client"

import { track } from "@vercel/analytics"
import { usePathname } from "next/navigation"
import { useEffect } from "react"

function send(event: string | undefined, location: string | undefined) {
  if (!event) return
  try {
    track(event, { location: location ?? "unknown", path: window.location.pathname })
  } catch {
    /* analytics must never break the page */
  }
}

/**
 * Privacy-safe CTA measurement.
 *
 * Elements opt in with an event name, plus data-track-location="...":
 * - data-track        → sent when the element is clicked;
 * - data-track-submit → on a <form>, sent when it is submitted (so only after
 *   the browser's own validation passes, unlike a click on the button);
 * - data-track-view   → sent once per page view, when half the element (or half
 *   the screen) is visible.
 *
 * Only the event name, the location label and the page path are sent —
 * never form contents, names, phone numbers or anything health-related.
 * (Vercel Web Analytics custom events require a Pro or Enterprise plan;
 * on other plans these calls are silently ignored.)
 */
export default function TrackClicks() {
  const pathname = usePathname()

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-track]")
      if (el) send(el.dataset.track, el.dataset.trackLocation)
    }
    const onSubmit = (e: SubmitEvent) => {
      const form = e.target as HTMLElement
      send(form.dataset.trackSubmit, form.dataset.trackLocation)
    }
    document.addEventListener("click", onClick, { capture: true })
    document.addEventListener("submit", onSubmit, { capture: true })
    return () => {
      document.removeEventListener("click", onClick, { capture: true })
      document.removeEventListener("submit", onSubmit, { capture: true })
    }
  }, [])

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>("[data-track-view]")
    if (targets.length === 0 || !("IntersectionObserver" in window)) return
    const seen = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Tall sections can never be 50% visible on a phone, so half a screenful counts too.
          if (entry.intersectionRatio < 0.5 && entry.intersectionRect.height < window.innerHeight / 2) continue
          const el = entry.target as HTMLElement
          observer.unobserve(el)
          const event = el.dataset.trackView
          if (!event || seen.has(event)) continue
          seen.add(event)
          send(event, el.dataset.trackLocation)
        }
      },
      { threshold: [0.1, 0.25, 0.5, 0.75] },
    )
    targets.forEach((t) => observer.observe(t))
    return () => observer.disconnect()
  }, [pathname])

  return null
}
