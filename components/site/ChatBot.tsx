"use client"

import dynamic from "next/dynamic"
import { useCallback, useRef, useState } from "react"

// Few visitors open the chat, so its code is fetched on the first tap.
const ChatPanel = dynamic(() => import("./ChatPanel"))

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  const close = useCallback(() => {
    setOpen(false)
    // The button is hidden while the panel is open; give it focus back once visible.
    requestAnimationFrame(() => toggle.current?.focus({ preventScroll: true }))
  }, [])

  return (
    <>
      {loaded && <ChatPanel open={open} onClose={close} />}
      {/* Hidden while open: it would sit on top of the panel's Send button. */}
      <button
        ref={toggle}
        type="button"
        onClick={() => {
          setLoaded(true)
          setOpen(true)
        }}
        aria-expanded={open}
        aria-label="Open chat"
        className={`no-print fixed bottom-[5.25rem] right-4 z-50 grid h-12 w-12 place-items-center rounded-full border-2 border-ink bg-butter text-xl shadow-[3px_3px_0_0_var(--color-ink)] transition duration-200 hover:-translate-y-0.5 active:scale-95 sm:bottom-24 sm:right-6 ${open ? "invisible" : ""}`}
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 20.5l1.6-5A8.5 8.5 0 1 1 21 11.5z" />
        </svg>
      </button>
    </>
  )
}
