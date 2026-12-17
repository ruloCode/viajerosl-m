"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { AnimatePresence, m, useReducedMotion } from "framer-motion"
import { Clock, MapPin, Users } from "lucide-react"
import { tourCategories, tours, type Tour } from "@/lib/data"
import { ease } from "@/lib/motion"
import { formatCop, MAPS_URL, PHONE_TEL } from "@/lib/site"
import { SectionHeading } from "@/components/section-heading"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { cn } from "@/lib/utils"

const difficultyClass: Record<Tour["difficulty"], string> = {
  Fácil: "bg-turquoise/10 text-turquoise-ink",
  Moderada: "bg-sun/20 text-ink",
  Principiante: "bg-ocean/10 text-ocean",
}

const facts = [
  { title: "Precios por persona", text: "No incluyen traslados desde Ladrilleros o La Barra." },
  { title: "Salida", text: "Muelle de Juanchaco." },
  { title: "Reserva con 24 h", text: "Se recomienda reservar con anticipación." },
  { title: "Ballenas", text: "Julio a noviembre, la mejor época." },
]

function TourCard({ tour, featured = false }: { tour: Tour; featured?: boolean }) {
  const reduce = useReducedMotion()
  if (featured) {
    return (
      <article className="group relative min-h-[460px] overflow-hidden rounded-brand bg-ink text-white">
        <m.div className="absolute inset-0" whileHover={reduce ? undefined : { scale: 1.04 }} transition={{ duration: 0.6, ease: ease.editorial }}>
          <Image
            src={tour.image.src}
            alt={tour.image.alt}
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover"
            style={{ objectPosition: tour.image.position ?? "center" }}
          />
        </m.div>
        <div className="absolute inset-0 bg-ink/45" />
        <div className="relative flex h-full min-h-[460px] flex-col justify-end p-6 md:p-8">
          <p className="text-sm text-white/80">{tour.category}</p>
          <h3 className="type-h3 mt-2 font-heading font-medium text-white">{tour.name}</h3>
          <p className="mt-3 max-w-[46ch] text-white/90">{tour.description}</p>
          <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <div>
              <dt className="text-white/70">Duración</dt>
              <dd>{tour.duration}</dd>
            </div>
            <div>
              <dt className="text-white/70">Dificultad</dt>
              <dd>{tour.difficulty}</dd>
            </div>
            <div>
              <dt className="text-white/70">Desde</dt>
              <dd>{formatCop(tour.price)}</dd>
            </div>
          </dl>
          <WhatsAppButton
            context={{ kind: "tour", name: tour.name, duration: tour.duration, price: tour.price }}
            className="mt-6 w-fit"
          >
            Reservar
          </WhatsAppButton>
        </div>
      </article>
    )
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-brand border border-line bg-white shadow-e1 transition duration-200 ease-standard md:hover:-translate-y-0.5 md:hover:border-ink/20 md:hover:shadow-e2">
      <div className="relative aspect-[4/3] overflow-hidden bg-ink">
        <Image
          src={tour.image.src}
          alt={tour.image.alt}
          fill
          placeholder="blur"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 90vw"
          className="object-cover transition duration-700 ease-editorial md:group-hover:scale-[1.04]"
          style={{ objectPosition: tour.image.position ?? "center" }}
        />
        <span className={cn("absolute left-3 top-3 rounded-full px-3 py-1 text-sm", difficultyClass[tour.difficulty])}>
          {tour.difficulty}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm text-turquoise-ink">{tour.category}</p>
        <h3 className="mt-1 font-heading text-2xl font-medium leading-tight text-ink">{tour.name}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-muted">{tour.description}</p>
        <dl className="mt-4 grid grid-cols-2 gap-2 text-sm">
          <div>
            <dt className="text-ink-muted">Duración</dt>
            <dd className="text-ink">{tour.duration}</dd>
          </div>
          <div>
            <dt className="text-ink-muted">Desde</dt>
            <dd className="font-medium text-turquoise-ink">{formatCop(tour.price)}</dd>
          </div>
        </dl>
        <p className="mt-3 text-sm text-ink-muted">{tour.highlights.join(" · ")}</p>
        <WhatsAppButton
          context={{ kind: "tour", name: tour.name, duration: tour.duration, price: tour.price }}
          className="mt-5 h-11 w-full"
        >
          Reservar
        </WhatsAppButton>
      </div>
    </article>
  )
}

export default function BahiaMalagaTours() {
  const [category, setCategory] = useState<(typeof tourCategories)[number]>("Todos")
  const scroller = useRef<HTMLDivElement>(null)
  const [dot, setDot] = useState(0)
  const filtered = category === "Todos" ? tours : tours.filter((tour) => tour.category === category)
  const whale = tours.find((tour) => tour.id === 6)
  const others = tours.filter((tour) => tour.id !== 6)

  return (
    <section id="tours" className="section-y bg-sand">
      <div className="container-lm">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="Bahía Málaga" title="Tours en Bahía Málaga" className="max-w-xl">
            Descubre la biodiversidad única de Bahía Málaga con nuestros tours especializados. Cada experiencia está
            diseñada para conectarte con la naturaleza y la cultura del Pacífico.
          </SectionHeading>
          <div className="flex gap-2 overflow-x-auto no-scrollbar" role="toolbar" aria-label="Filtrar tours">
            {tourCategories.map((item) => {
              const active = category === item
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setCategory(item)
                    setDot(0)
                    scroller.current?.scrollTo({ left: 0 })
                  }}
                  className={cn(
                    "relative h-11 shrink-0 rounded-full px-4 text-sm font-medium",
                    active ? "text-sand" : "border border-line bg-white text-ink",
                  )}
                >
                  {active ? (
                    <m.span
                      layoutId="tour-filter"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  ) : null}
                  <span className="relative z-10">{item}</span>
                </button>
              )
            })}
          </div>
        </div>

        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact) => (
            <li key={fact.title} className="rounded-brand border border-line bg-white p-4">
              <p className="font-medium text-ink">{fact.title}</p>
              <p className="mt-1 text-sm text-ink-muted">{fact.text}</p>
            </li>
          ))}
        </ul>

        <div
          ref={scroller}
          className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 no-scrollbar md:hidden"
          onScroll={(event) => {
            const el = event.currentTarget
            const width = el.clientWidth * 0.85
            setDot(Math.min(filtered.length - 1, Math.max(0, Math.round(el.scrollLeft / width))))
          }}
          tabIndex={0}
          aria-label="Carrusel de tours"
        >
          {filtered.map((tour) => (
            <div key={tour.id} className="w-[85%] shrink-0 snap-start">
              <TourCard tour={tour} />
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-center gap-1.5 md:hidden" aria-hidden>
          {filtered.map((tour, index) => (
            <span key={tour.id} className={cn("h-1.5 rounded-full bg-ink", index === dot ? "w-4" : "w-1.5 opacity-30")} />
          ))}
        </div>

        {category === "Todos" && whale ? (
          <div className="mt-8 hidden gap-5 md:grid md:grid-cols-12">
            <div className="md:col-span-7 md:row-span-2">
              <TourCard tour={whale} featured />
            </div>
            {others.slice(0, 2).map((tour) => (
              <div key={tour.id} className="md:col-span-5">
                <TourCard tour={tour} />
              </div>
            ))}
            {others.slice(2).map((tour) => (
              <div key={tour.id} className="md:col-span-4">
                <TourCard tour={tour} />
              </div>
            ))}
          </div>
        ) : (
          <AnimatePresence mode="popLayout">
            <m.div layout className="mt-8 hidden gap-5 md:grid md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((tour) => (
                <m.div
                  key={tour.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: ease.editorial }}
                >
                  <TourCard tour={tour} />
                </m.div>
              ))}
            </m.div>
          </AnimatePresence>
        )}

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {[
            { icon: MapPin, title: "Punto de Encuentro", text: "Muelle de Juanchaco. Todos los tours inician aquí." },
            { icon: Clock, title: "Horarios Flexibles", text: "Tours disponibles según condiciones climáticas y mareas." },
            { icon: Users, title: "Grupos Pequeños", text: "Máximo 8 personas por tour para una mejor experiencia." },
          ].map((item) => (
            <div key={item.title} className="rounded-brand border border-line bg-white p-6">
              <item.icon className="h-5 w-5 text-turquoise-ink" aria-hidden />
              <h3 className="mt-3 font-heading text-2xl font-medium text-ink">{item.title}</h3>
              <p className="mt-2 text-ink-muted">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-brand bg-ink p-6 text-white md:flex-row md:items-center md:p-8">
          <div>
            <h3 className="type-h3 font-heading font-normal">¿Listo para tu aventura en Bahía Málaga?</h3>
            <p className="mt-2 max-w-xl text-white/80">
              Contacta con nuestros expertos para personalizar tu experiencia y crear el itinerario perfecto según tus
              intereses y tiempo disponible.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a href={`tel:${PHONE_TEL}`} className="inline-flex h-12 items-center justify-center rounded-full bg-coral px-5 font-medium text-white hover:bg-coral-600">
              Llamar ahora
            </a>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white px-5 text-white"
            >
              Ver ubicación
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
