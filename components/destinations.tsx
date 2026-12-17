"use client"

import Image from "next/image"
import { destinations } from "@/lib/data"
import { destinationMessage, waLink } from "@/lib/site"
import { badgeGlass, photoZoom } from "@/lib/surfaces"
import { CardReveal } from "@/components/motion/stagger"
import { SectionHeading } from "@/components/section-heading"
import { cn } from "@/lib/utils"

export default function Destinations() {
  return (
    <section id="destinos" className="section-y bg-[#EFE9DE]">
      <div className="container-lm">
        <SectionHeading eyebrow="El mapa" title="Destinos que te enamorarán">
          Explora los rincones más hermosos del Pacífico colombiano, donde la naturaleza y la cultura se encuentran
          para crear experiencias únicas.
        </SectionHeading>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((destination, index) => (
            <CardReveal key={destination.name} index={index} columns={4}>
              <article className="group relative flex h-full min-h-[480px] flex-col overflow-hidden rounded-brand bg-ink shadow-[0_1px_2px_rgba(23,38,44,0.05),0_16px_36px_-18px_rgba(23,38,44,0.28)] aspect-[3/4]">
                <Image
                  src={destination.image.src}
                  alt={destination.image.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className={photoZoom}
                  style={{ objectPosition: destination.image.position ?? "center" }}
                />
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(23,38,44,0.28)_0%,rgba(23,38,44,0.02)_30%,rgba(23,38,44,0.78)_62%,rgba(23,38,44,0.96)_100%)]" />
                <span className={cn(badgeGlass, "absolute left-3 top-3")}>★ {destination.rating.toFixed(1)}</span>
                <div className="relative flex flex-1 flex-col p-5 text-white">
                  <h3 className="mt-auto font-heading text-[1.75rem] font-medium leading-tight">{destination.name}</h3>
                  <p className="mt-2 min-h-[4.5rem] text-sm leading-relaxed text-white/90">{destination.description}</p>
                  <div className="mt-auto shrink-0 pt-5">
                    <p className="border-t border-white/25 pt-4 text-sm text-white/80">{destination.duration}</p>
                    <a
                      href={waLink(destinationMessage(destination.name))}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-event="whatsapp_click"
                      data-context="destination"
                      className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-full bg-white text-sm font-medium text-[#17262C] transition duration-300 hover:-translate-y-0.5 hover:bg-[#F7F3EC]"
                    >
                      Preguntar por {destination.name}
                    </a>
                  </div>
                </div>
              </article>
            </CardReveal>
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
