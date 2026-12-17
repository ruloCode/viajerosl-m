"use client"

import { useRef } from "react"
import Image from "next/image"
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { nightImage } from "@/lib/data"
import { ease } from "@/lib/motion"
import { ctaGlow } from "@/lib/surfaces"
import { EMAIL, PHONE_DISPLAY } from "@/lib/site"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { cn } from "@/lib/utils"

export default function FinalCta() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"])

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#17262C] py-24 text-white md:py-32">
      <m.div className="absolute inset-x-0 -bottom-[12%] -top-[12%]" style={reduce ? undefined : { y }}>
        <Image
          src={nightImage.src}
          alt={nightImage.alt}
          fill
          placeholder="blur"
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: nightImage.position ?? "center" }}
        />
      </m.div>
      <div className="absolute inset-0 bg-[#17262C]/[.62]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.18),transparent_52%),radial-gradient(ellipse_at_bottom_left,rgba(0,178,172,0.16),transparent_46%)]" />
      <div className="container-lm relative">
        <m.div
          className="max-w-xl rounded-brand border border-white/[.12] bg-white/[0.06] p-8 backdrop-blur-md md:p-10"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reduce ? 0.2 : 0.7, ease: ease.luxury }}
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-sun">El siguiente viaje</p>
          <h2 className="type-h2 mt-3 max-w-[14ch] font-heading font-normal">¿Listo para el Pacífico?</h2>
          <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-white/[.85]">
            Creamos experiencias a tu medida: grupos familiares, celebraciones y viajes que combinan selva, mar y cultura.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <WhatsAppButton context={{ kind: "general" }} className={cn("w-full sm:w-auto", ctaGlow)} />
            <a href={`mailto:${EMAIL}`} className="inline-flex h-12 items-center text-white underline-offset-4 hover:underline">
              Escríbenos: {EMAIL}
            </a>
          </div>
          <p className="mt-4 text-sm tabular-nums text-white/70">{PHONE_DISPLAY}</p>
        </m.div>
      </div>
    </section>
  )
}
