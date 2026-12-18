"use client"

import { useRef, useState } from "react"
import { m, useReducedMotion } from "framer-motion"
import { testimonials } from "@/lib/data"
import { cardViewport, ease } from "@/lib/motion"
import { SHOW_TESTIMONIALS } from "@/lib/site"
import { SectionHeading } from "@/components/section-heading"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { cn } from "@/lib/utils"

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
}

function Card({ item }: { item: (typeof testimonials)[number] }) {
  return (
    <article className="flex h-full flex-col rounded-brand border border-[#17262C]/15 bg-white p-6 shadow-[0_1px_2px_rgba(23,38,44,0.05),0_14px_32px_-18px_rgba(23,38,44,0.28)]">
      <p className="text-sun" aria-label={`${item.rating} de 5`}>
        {"★".repeat(item.rating)}
      </p>
      <blockquote className="mt-3 font-heading text-xl leading-snug text-ink">“{item.text}”</blockquote>
      <div className="mt-auto flex items-center gap-3 pt-6">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-sand font-medium text-ink" aria-hidden>
          {initials(item.name)}
        </span>
        <div>
          <p className="font-medium text-ink">{item.name}</p>
          <p className="text-sm text-ink-muted">
            {item.location} · {item.trip}
          </p>
        </div>
      </div>
    </article>
  )
}

export default function Testimonials() {
  const reduce = useReducedMotion()
  const scroller = useRef<HTMLDivElement>(null)
  const [dot, setDot] = useState(0)
  if (!SHOW_TESTIMONIALS) return null

  const loop = [...testimonials, ...testimonials]

  return (
    <section id="testimonios" className="section-y overflow-hidden bg-[#EFE9DE]">
      <div className="container-lm">
        <SectionHeading eyebrow="Voces" title="Lo que dicen nuestros viajeros">
          Más de 2,000 viajeros han confiado en nosotros para descubrir la magia del Pacífico colombiano.
        </SectionHeading>
        <dl className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            ["4.9", "Calificación promedio"],
            ["98%", "Clientes satisfechos"],
            ["85%", "Clientes que regresan"],
            ["2000+", "Viajeros felices"],
          ].map(([value, label], index) => (
            <m.div
              key={label}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={cardViewport}
              transition={{ duration: reduce ? 0.2 : 0.7, ease: ease.luxury, delay: reduce ? 0 : index * 0.07 }}
            >
              <dt className="font-heading text-4xl tabular-nums text-ink">{value}</dt>
              <dd className="text-sm text-ink-muted">{label}</dd>
            </m.div>
          ))}
        </dl>
      </div>

      <div className="marquee mt-10 hidden md:block">
        <div className="marquee-track flex w-max animate-marquee gap-4 px-4">
          {loop.map((item, index) => (
            <div key={`${item.name}-${index}`} className="w-[360px] shrink-0">
              <Card item={item} />
            </div>
          ))}
        </div>
      </div>

      <div className="container-lm md:hidden">
        <div
          ref={scroller}
          className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto no-scrollbar"
          tabIndex={0}
          role="region"
          onScroll={(event) => {
            const el = event.currentTarget
            setDot(Math.round(el.scrollLeft / (el.clientWidth * 0.86)))
          }}
          onKeyDown={(event) => {
            if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return
            event.preventDefault()
            const el = event.currentTarget
            const step = el.clientWidth * 0.86
            el.scrollBy({ left: event.key === "ArrowRight" ? step : -step, behavior: "smooth" })
          }}
          aria-label="Testimonios"
        >
          {testimonials.map((item) => (
            <div key={item.name} className="w-[86%] shrink-0 snap-start">
              <Card item={item} />
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-center gap-1.5" aria-hidden>
          {testimonials.map((item, index) => (
            <span key={item.name} className={cn("h-1.5 rounded-full bg-ink", index === dot ? "w-4" : "w-1.5 opacity-30")} />
          ))}
        </div>
      </div>

      <div className="container-lm mt-10">
        <WhatsAppButton context={{ kind: "general" }}>Planear mi viaje</WhatsAppButton>
      </div>
    </section>
  )
}
