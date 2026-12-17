"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { AnimatePresence, m, useReducedMotion } from "framer-motion"
import { ease } from "@/lib/motion"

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
  const reduce = useReducedMotion()
  const [show, setShow] = useState(true)

  useEffect(() => {
    let seen = false
    try {
      seen = sessionStorage.getItem("lm-intro-seen") === "1"
    } catch {
      seen = true
    }

    if (seen || reduce) {
      markSeen()
      setShow(false)
      return
    }

    document.body.style.overflow = "hidden"
    const exitTimer = window.setTimeout(() => {
      window.dispatchEvent(new Event("lm-intro-exit"))
      setShow(false)
    }, 1000)
    const safety = window.setTimeout(() => {
      window.dispatchEvent(new Event("lm-intro-exit"))
      setShow(false)
    }, 2000)

    return () => {
      window.clearTimeout(exitTimer)
      window.clearTimeout(safety)
      document.body.style.overflow = ""
    }
  }, [reduce])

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
            onClick={() => {
              window.dispatchEvent(new Event("lm-intro-exit"))
              setShow(false)
            }}
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-ink focus:px-4 focus:py-3 focus:text-sand"
          >
            Saltar intro
          </button>
          <div aria-hidden className="grid h-full place-items-center">
            <div className="flex flex-col items-center">
              <div className="relative h-[72px] w-[168px] md:h-24 md:w-[224px]">
                <div className="intro-bird absolute left-0 top-0">
                  <Image
                    src="/images/logo-ave.png"
                    alt=""
                    width={371}
                    height={411}
                    priority
                    className="h-[72px] w-auto md:h-24"
                  />
                </div>
                <div className="intro-word absolute inset-0">
                  <m.div layoutId="lm-logo">
                    <Image
                      src="/images/logo-lm.png"
                      alt=""
                      width={954}
                      height={412}
                      priority
                      className="h-[72px] w-auto md:h-24"
                    />
                  </m.div>
                </div>
              </div>
              <div className="intro-line mt-4 h-0.5 w-24 bg-turquoise md:w-32" />
            </div>
          </div>
        </m.div>
      ) : null}
    </AnimatePresence>
  )
}
