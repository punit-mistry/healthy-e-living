"use client"

import type Lenis from "lenis"
import "lenis/dist/lenis.css"
import { usePathname } from "next/navigation"
import { useEffect, useRef } from "react"

let instance: Lenis | null = null

/** Jump (or glide) to the top, whether or not Lenis is running. */
export function scrollToTop(immediate = false) {
  if (instance) instance.scrollTo(0, { immediate, force: true })
  else window.scrollTo({ top: 0, behavior: immediate ? "instant" : "smooth" })
}

/**
 * Lenis smooth scrolling for the page, for mouse and trackpad users only:
 * phones already scroll natively (Lenis leaves touch alone), so they never
 * download it. Off for reduced-motion users, and it
 * never touches scrolling inside open dialogs (the Diwali offer, mobile menu).
 * Also resets to the top on every route change, so nav clicks always land at
 * the top of the new page.
 */
export default function SmoothScroll() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return
    let cancelled = false
    let frame = 0
    import("lenis")
      .then(({ default: LenisScroll }) => {
        if (cancelled) return
        const lenis = new LenisScroll({
          anchors: true,
          prevent: (node) => node.closest("dialog") !== null,
        })
        instance = lenis
        frame = requestAnimationFrame(function raf(time) {
          lenis.raf(time)
          frame = requestAnimationFrame(raf)
        })
      })
      .catch(() => {
        /* native scrolling keeps working */
      })
    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
      instance?.destroy()
      instance = null
    }
  }, [])

  const isFirst = useRef(true)
  useEffect(() => {
    // Not on the first load: someone may already be scrolling (or reloading
    // mid-page) by the time this runs.
    if (isFirst.current) {
      isFirst.current = false
      return
    }
    if (window.location.hash) return
    scrollToTop(true)
  }, [pathname])

  return null
}
