"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { AnimatePresence, m, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { Clock, MapPin, Users } from "lucide-react"
import { tourCategories, tours, type Tour } from "@/lib/data"
import { cardHidden, cardShown, cardTransition, cardViewport, ease } from "@/lib/motion"
import { badgeGlass, cardHover, cardSurface, ctaGlow, photoScrim, photoZoom } from "@/lib/surfaces"
import { formatCop, MAPS_URL, PHONE_TEL } from "@/lib/site"
import { SectionHeading } from "@/components/section-heading"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { cn } from "@/lib/utils"

const facts = [
  { title: "Precios por persona", text: "No incluyen traslados desde Ladrilleros o La Barra." },
  { title: "Salida", text: "Muelle de Juanchaco." },
  { title: "Reserva con 24 h", text: "Se recomienda reservar con anticipación." },
  { title: "Ballenas", text: "Julio a noviembre, la mejor época." },
]

const logistics = [
  { icon: MapPin, title: "Punto de Encuentro", text: "Muelle de Juanchaco. Todos los tours inician aquí." },
  { icon: Clock, title: "Horarios Flexibles", text: "Tours disponibles según condiciones climáticas y mareas." },
  { icon: Users, title: "Grupos Pequeños", text: "Máximo 8 personas por tour para una mejor experiencia." },
]

function FeaturedSpotlight({ tour }: { tour: Tour }) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"])

  return (
    <m.article
      ref={ref}
      className="group grid overflow-hidden rounded-brand bg-[#17262C] text-white shadow-[0_1px_2px_rgba(23,38,44,0.06),0_24px_50px_-20px_rgba(23,38,44,0.35),0_40px_80px_-36px_rgba(23,38,44,0.28)] lg:grid-cols-12"
      initial={reduce ? { opacity: 0 } : cardHidden}
      whileInView={cardShown}
      viewport={cardViewport}
      transition={cardTransition(reduce, 0, 1)}
    >
      <div className="relative min-h-[340px] overflow-hidden sm:min-h-[420px] lg:col-span-7 lg:min-h-[560px]">
        <m.div className="absolute inset-x-0 -bottom-[12%] -top-[12%]" style={reduce ? undefined : { y }}>
          <Image
            src={tour.image.src}
            alt={tour.image.alt}
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 58vw, 100vw"
            className={photoZoom}
            style={{ objectPosition: tour.image.position ?? "center 55%" }}
          />
        </m.div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17262C]/[.55] via-transparent to-[#17262C]/[.15]" />
        <span className={cn(badgeGlass, "absolute left-4 top-4")}>{tour.difficulty}</span>
      </div>

      <div className="relative flex flex-col px-6 py-8 sm:px-8 lg:col-span-5 lg:px-10 lg:py-12">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,178,172,0.16),transparent_58%)]" />
        <div className="relative flex flex-1 flex-col">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-turquoise">{tour.category}</p>
          <h3 className="mt-3 font-heading text-[2rem] font-medium leading-[1.12] text-white sm:text-4xl">{tour.name}</h3>
          <p className="mt-4 max-w-[42ch] text-base leading-relaxed text-white/80">{tour.description}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {tour.highlights.map((item) => (
              <li key={item} className="rounded-full border border-white/[.15] bg-white/10 px-3 py-1.5 text-sm text-white/90">
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-5">
            <dl className="grid grid-cols-3 gap-3 border-t border-white/[.15] pt-5 text-sm">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.16em] text-white/[.55]">Duración</dt>
                <dd className="mt-1 font-medium tabular-nums">{tour.duration}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.16em] text-white/[.55]">Dificultad</dt>
                <dd className="mt-1 font-medium">{tour.difficulty}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.16em] text-white/[.55]">Desde</dt>
                <dd className="mt-1 font-medium tabular-nums text-sun">{formatCop(tour.price)}</dd>
              </div>
            </dl>
            <WhatsAppButton
              context={{ kind: "tour", name: tour.name, duration: tour.duration, price: tour.price }}
              className={cn("mt-6 w-full", ctaGlow)}
            >
              Reservar
            </WhatsAppButton>
          </div>
        </div>
      </div>
    </m.article>
  )
}

function TourCard({ tour }: { tour: Tour }) {
  return (
    <article className={cn("group flex h-full flex-col overflow-hidden rounded-brand", cardSurface, cardHover)}>
      <div className="relative aspect-[4/3] overflow-hidden bg-ink">
        <Image
          src={tour.image.src}
          alt={tour.image.alt}
          fill
          placeholder="blur"
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className={photoZoom}
          style={{ objectPosition: tour.image.position ?? "center" }}
        />
        <div className={photoScrim} />
        <span className={cn(badgeGlass, "absolute left-3 top-3")}>{tour.difficulty}</span>
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-turquoise-ink">{tour.category}</p>
        <h3 className="mt-2 font-heading text-2xl font-medium leading-tight text-ink">{tour.name}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-muted">{tour.description}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {tour.highlights.map((item) => (
            <li key={item} className="rounded-full bg-[#F7F3EC] px-2.5 py-1 text-xs leading-5 text-ink-muted">
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-5">
          <dl className="grid grid-cols-2 gap-3 border-t border-[#17262C]/10 pt-4 text-sm">
            <div>
              <dt className="text-[11px] uppercase tracking-[0.16em] text-ink-muted">Duración</dt>
              <dd className="mt-1 font-medium tabular-nums text-ink">{tour.duration}</dd>
            </div>
            <div className="text-right">
              <dt className="text-[11px] uppercase tracking-[0.16em] text-ink-muted">Desde</dt>
              <dd className="mt-1 font-medium tabular-nums text-turquoise-ink">{formatCop(tour.price)}</dd>
            </div>
          </dl>
          <WhatsAppButton
            context={{ kind: "tour", name: tour.name, duration: tour.duration, price: tour.price }}
            className="mt-5 h-12 w-full"
          >
            Reservar
          </WhatsAppButton>
        </div>
      </div>
    </article>
  )
}

export default function BahiaMalagaTours() {
  const reduce = useReducedMotion()
  const [category, setCategory] = useState<(typeof tourCategories)[number]>("Todos")
  const filters = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const row = filters.current
    const active = row?.querySelector<HTMLElement>("[aria-pressed='true']")
    if (!row || !active) return
    const left = active.offsetLeft - (row.clientWidth - active.offsetWidth) / 2
    row.scrollTo({ left: Math.max(0, left), behavior: "smooth" })
  }, [category])
  const filtered = category === "Todos" ? tours : tours.filter((tour) => tour.category === category)
  const solo = filtered.length === 1 ? filtered[0] : null
  const whale = !solo && (category === "Todos" || category === "Fauna") ? (filtered.find((tour) => tour.id === 6) ?? null) : null
  const gridTours = solo ? [] : whale ? filtered.filter((tour) => tour.id !== 6) : filtered
  const gridClass =
    gridTours.length === 2 || gridTours.length === 4
      ? "mt-7 grid grid-cols-1 items-stretch gap-7 md:grid-cols-2"
      : "mt-7 grid grid-cols-1 items-stretch gap-7 md:grid-cols-2 lg:grid-cols-3"

  return (
    <section id="tours" className="section-y bg-sand">
      <div className="container-lm">
        <div className="flex flex-col gap-8">
          <SectionHeading eyebrow="Bahía Málaga" title="Tours en Bahía Málaga" className="max-w-2xl">
            Descubre la biodiversidad única de Bahía Málaga con nuestros tours especializados. Cada experiencia está
            diseñada para conectarte con la naturaleza y la cultura del Pacífico.
          </SectionHeading>
          <div ref={filters} className="flex gap-2 overflow-x-auto pb-1 no-scrollbar" role="toolbar" aria-label="Filtrar tours">
            {tourCategories.map((item) => {
              const active = category === item
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(item)}
                  className={cn(
                    "relative h-11 shrink-0 rounded-full px-4 text-sm font-medium transition-colors duration-300",
                    active ? "text-sand" : "border border-[#17262C]/10 bg-white/80 text-ink",
                  )}
                >
                  {active ? (
                    <m.span
                      layoutId="tour-filter"
                      className="absolute inset-0 rounded-full bg-[#17262C]"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    />
                  ) : null}
                  <span className="relative z-10">{item}</span>
                </button>
              )
            })}
          </div>
          <p className="text-sm text-ink-muted" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? "tour" : "tours"}
          </p>
        </div>

        {solo ? (
          <div className="mt-8">
            <FeaturedSpotlight tour={solo} />
          </div>
        ) : null}

        {whale ? (
          <div className="mt-8">
            <FeaturedSpotlight tour={whale} />
          </div>
        ) : null}

        {gridTours.length === 0 && !solo ? (
          <p className="mt-8 text-ink-muted">No hay tours en esta categoría.</p>
        ) : gridTours.length > 0 ? (
          <div className={gridClass} aria-live="polite">
            <AnimatePresence mode="popLayout">
              {gridTours.map((tour, index) => (
                <m.div
                  key={tour.id}
                  layout
                  className="h-full"
                  initial={reduce ? { opacity: 0 } : cardHidden}
                  whileInView={cardShown}
                  exit={{ opacity: 0, scale: 0.98, transition: { duration: reduce ? 0.15 : 0.28, ease: ease.luxury } }}
                  viewport={cardViewport}
                  transition={cardTransition(reduce, index, 3)}
                >
                  <TourCard tour={tour} />
                </m.div>
              ))}
            </AnimatePresence>
          </div>
        ) : null}

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact, index) => (
            <m.li
              key={fact.title}
              className={cn("rounded-brand p-4", cardSurface)}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={cardViewport}
              transition={{ duration: reduce ? 0.2 : 0.7, ease: ease.luxury, delay: reduce ? 0 : index * 0.07 }}
            >
              <p className="font-medium text-ink">{fact.title}</p>
              <p className="mt-1 text-sm text-ink-muted">{fact.text}</p>
            </m.li>
          ))}
        </ul>

        <div className="mt-16 grid items-stretch gap-7 md:grid-cols-3">
          {logistics.map((item, index) => (
            <m.div
              key={item.title}
              className={cn("flex h-full flex-col rounded-brand p-6", cardSurface)}
              initial={reduce ? { opacity: 0 } : cardHidden}
              whileInView={cardShown}
              viewport={cardViewport}
              transition={cardTransition(reduce, index, 3)}
            >
              <item.icon className="h-5 w-5 text-turquoise-ink" aria-hidden />
              <h3 className="mt-3 font-heading text-2xl font-medium text-ink">{item.title}</h3>
              <p className="mt-2 text-ink-muted">{item.text}</p>
            </m.div>
          ))}
        </div>

        <div className="relative mt-10 overflow-hidden rounded-brand bg-[#17262C] p-6 text-white md:p-8">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(0,178,172,0.2),transparent_55%)]" />
          <div className="relative flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h3 className="type-h3 font-heading font-normal">¿Listo para tu aventura en Bahía Málaga?</h3>
              <p className="mt-2 max-w-xl text-white/80">
                Contacta con nuestros expertos para personalizar tu experiencia y crear el itinerario perfecto según tus
                intereses y tiempo disponible.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href={`tel:${PHONE_TEL}`}
                className={cn(
                  "inline-flex h-12 items-center justify-center rounded-full bg-coral px-5 font-medium text-white transition duration-300 hover:bg-coral-600",
                  ctaGlow,
                )}
              >
                Llamar ahora
              </a>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/25 px-5 text-white transition duration-300 hover:bg-white/10"
              >
                Ver ubicación
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
