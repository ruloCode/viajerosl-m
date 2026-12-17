"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { destinations } from "@/lib/data"
import { destinationMessage, waLink } from "@/lib/site"
import { SectionHeading } from "@/components/section-heading"
import { cn } from "@/lib/utils"

export default function Destinations() {
  const scroller = useRef<HTMLDivElement>(null)
  const [dot, setDot] = useState(0)

  return (
    <section id="destinos" className="section-y bg-white">
      <div className="container-lm">
        <SectionHeading eyebrow="El mapa" title="Destinos que te enamorarán">
          Explora los rincones más hermosos del Pacífico colombiano, donde la naturaleza y la cultura se encuentran
          para crear experiencias únicas.
        </SectionHeading>

        <div
          ref={scroller}
          className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 no-scrollbar lg:grid lg:grid-cols-4 lg:overflow-visible"
          onScroll={(event) => {
            const el = event.currentTarget
            setDot(Math.round(el.scrollLeft / (el.clientWidth * 0.78)))
          }}
          tabIndex={0}
          aria-label="Destinos"
        >
          {destinations.map((destination) => (
            <article
              key={destination.name}
              className="group relative aspect-[3/4] w-[78%] shrink-0 snap-start overflow-hidden rounded-brand bg-ink lg:w-auto"
            >
              <Image
                src={destination.image.src}
                alt={destination.image.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 25vw, 80vw"
                className="object-cover transition duration-700 ease-editorial md:group-hover:scale-[1.04]"
                style={{ objectPosition: destination.image.position ?? "center" }}
              />
              <div className="absolute inset-0 bg-ink/45" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="text-sm text-sun">★ {destination.rating.toFixed(1)}</p>
                <h3 className="mt-1 font-heading text-[30px] font-medium leading-none">{destination.name}</h3>
                <p className="mt-2 text-sm text-white/80">{destination.duration}</p>
                <p className="mt-3 max-h-0 overflow-hidden text-sm leading-relaxed text-white/90 transition-all duration-300 ease-editorial md:group-hover:max-h-40">
                  {destination.description}
                </p>
                <a
                  href={waLink(destinationMessage(destination.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-event="whatsapp_click"
                  data-context="destination"
                  className="mt-4 inline-flex h-11 items-center text-sm font-medium text-white underline-offset-4 hover:underline"
                >
                  Preguntar por {destination.name}
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-4 flex justify-center gap-1.5 lg:hidden" aria-hidden>
          {destinations.map((destination, index) => (
            <span key={destination.name} className={cn("h-1.5 rounded-full bg-ink", index === dot ? "w-4" : "w-1.5 opacity-30")} />
          ))}
        </div>
        <p className="mt-8 text-sm text-ink-muted">
          También salimos hacia Nuquí y El Valle.{" "}
          <a
            className="text-turquoise-ink underline-offset-4 hover:underline"
            href={waLink(destinationMessage("Nuquí o El Valle"))}
            target="_blank"
            rel="noopener noreferrer"
          >
            Cuéntanos a dónde quieres ir
          </a>
          .
        </p>
      </div>
    </section>
  )
}
