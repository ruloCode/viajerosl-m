"use client"

import { useEffect, useState } from "react"
import { MapPin } from "lucide-react"
import { m, useReducedMotion } from "framer-motion"
import { ease } from "@/lib/motion"
import { WhatsAppButton } from "@/components/whatsapp-button"

export function MobileCtaBar() {
  const reduce = useReducedMotion()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const hero = document.getElementById("inicio")
    const footer = document.getElementById("contacto")
    if (!hero || !footer) return

    let heroOut = false
    let footerIn = false
    const update = () => setVisible(heroOut && !footerIn)

    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        heroOut = !entry.isIntersecting
        update()
      },
      { threshold: 0 },
    )
    const footerObserver = new IntersectionObserver(
      ([entry]) => {
        footerIn = entry.isIntersecting
        update()
      },
      { threshold: 0.08 },
    )
    heroObserver.observe(hero)
    footerObserver.observe(footer)
    return () => {
      heroObserver.disconnect()
      footerObserver.disconnect()
    }
  }, [])

  return (
    <m.div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-sand/95 backdrop-blur md:hidden"
      style={{ paddingBottom: "max(12px, env(safe-area-inset-bottom))" }}
      initial={false}
      animate={{ y: visible ? 0 : "110%" }}
      transition={{ duration: reduce ? 0.2 : 0.4, ease: ease.editorial }}
      aria-hidden={!visible}
    >
      <div className="flex items-center gap-2 px-4 pt-3">
        <WhatsAppButton context={{ kind: "general" }} className="h-12 min-h-12 flex-1" />
        <a
          href="#tours"
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise-ink"
          aria-label="Ver tours"
          tabIndex={visible ? 0 : -1}
        >
          <MapPin className="h-5 w-5" />
        </a>
      </div>
    </m.div>
  )
}
