"use client"

import { useEffect, useRef, useState, type SyntheticEvent } from "react"
import { AnimatePresence, m } from "framer-motion"
import { ease } from "@/lib/motion"

const MOBILE_SRC = "/videos/intro/vlm-logo-loader-v2-mobile-sand.mp4"
const DESKTOP_SRC = "/videos/intro/vlm-logo-loader-v2-desktop-sand.mp4"

function markSeen() {
  try {
    sessionStorage.setItem("lm-intro-seen", "1")
  } catch {
    /* almacenamiento no disponible */
  }
  document.documentElement.dataset.intro = "off"
  document.body.style.overflow = ""
  window.dispatchEvent(new Event("lm-intro-done"))
}

export function IntroLoader() {
  const [show, setShow] = useState(true)
  const left = useRef(false)
  const mobileRef = useRef<HTMLVideoElement>(null)
  const desktopRef = useRef<HTMLVideoElement>(null)

  const leave = () => {
    if (left.current) return
    left.current = true
    window.dispatchEvent(new Event("lm-intro-exit"))
    setShow(false)
  }

  const leaveRef = useRef(leave)
  leaveRef.current = leave

  useEffect(() => {
    document.body.style.overflow = "hidden"
    const safety = window.setTimeout(() => leaveRef.current(), 4000)

    const arm = (video: HTMLVideoElement | null) => {
      if (!video || video.getClientRects().length === 0) {
        video?.pause()
        return
      }
      video.defaultMuted = true
      video.muted = true
      video.playsInline = true
      const pending = video.play()
      if (pending) pending.catch(() => {})
    }

    const sync = () => {
      arm(mobileRef.current)
      arm(desktopRef.current)
    }
    sync()
    const media = window.matchMedia("(min-width: 768px)")
    media.addEventListener("change", sync)

    return () => {
      window.clearTimeout(safety)
      media.removeEventListener("change", sync)
      document.body.style.overflow = ""
    }
  }, [])

  const onEnded = (event: SyntheticEvent<HTMLVideoElement>) => {
    if (event.currentTarget.getClientRects().length === 0) return
    leave()
  }

  return (
    <AnimatePresence onExitComplete={markSeen}>
      {show ? (
        <m.div
          className="intro-loader fixed inset-0 z-[100] bg-sand"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.45, ease: ease.inout }}
        >
          <button
            type="button"
            onClick={leave}
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-ink focus:px-4 focus:py-3 focus:text-sand"
          >
            Saltar intro
          </button>
          <video
            ref={mobileRef}
            className="absolute inset-0 h-full w-full object-contain md:hidden"
            src={MOBILE_SRC}
            autoPlay
            muted
            playsInline
            preload="auto"
            onEnded={onEnded}
            onError={onEnded}
            aria-hidden
          />
          <video
            ref={desktopRef}
            className="absolute inset-0 hidden h-full w-full object-contain md:block"
            src={DESKTOP_SRC}
            autoPlay
            muted
            playsInline
            preload="auto"
            onEnded={onEnded}
            onError={onEnded}
            aria-hidden
          />
        </m.div>
      ) : null}
    </AnimatePresence>
  )
}
