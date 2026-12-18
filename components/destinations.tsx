"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { destinations, type Destination } from "@/lib/data"
import { cardHidden, cardShown, cardTransition } from "@/lib/motion"
import { destinationMessage, waLink } from "@/lib/site"
import { badgeGlass } from "@/lib/surfaces"
import { SectionHeading } from "@/components/section-heading"
import { cn } from "@/lib/utils"

function useNarrow() {
  const [narrow, setNarrow] = useState(false)

  useEffect(() => {
    const media = window.matchMedia("(max-width: 639px)")
    const update = () => setNarrow(media.matches)
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])

  return narrow
}

function DestinationCard({ destination, index, narrow }: { destination: Destination; index: number; narrow: boolean }) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const focus = useTransform(scrollYProgress, [0.34, 0.5, 0.66], [0, 1, 0])
  const cardScale = useTransform(focus, [0, 1], narrow ? [0.986, 1.018] : [0.997, 1.006])
  const photoY = useTransform(scrollYProgress, [0, 1], ["2%", "-2%"])
  const photoScale = useTransform(focus, [0, 1], narrow ? [1.05, 1.07] : [1.045, 1.045])
  const wash = useTransform(focus, [0, 1], narrow ? [0.18, 0] : [0, 0])
  const depth = useTransform(focus, [0, 1], narrow ? [0, 1] : [0, 0])
  const position = destination.image.position ?? "center"
  const motionOff = Boolean(reduce)
  const bahia = destination.name === "Bahía Málaga"

  return (
    <m.article
      ref={ref}
      className="w-full min-w-0 max-md:[scroll-margin-bottom:5.75rem]"
      initial={motionOff ? { opacity: 0 } : cardHidden}
      whileInView={cardShown}
      viewport={{ once: true, amount: narrow ? 0.34 : 0.22 }}
      transition={cardTransition(reduce, index, narrow ? 1 : 4)}
    >
      <m.div
        className="relative w-full origin-center will-change-transform"
        style={motionOff ? undefined : { scale: cardScale }}
      >
        <m.div
          aria-hidden
          className="pointer-events-none absolute inset-2 rounded-brand shadow-[0_16px_28px_-8px_rgba(23,38,44,0.28),0_28px_50px_-12px_rgba(23,38,44,0.34)]"
          style={{ opacity: motionOff ? 0 : depth }}
        />
        <div className="relative flex aspect-[3/4] w-full flex-col overflow-hidden rounded-brand bg-ink shadow-[0_1px_1px_rgba(23,38,44,0.08),0_12px_28px_-14px_rgba(23,38,44,0.4),inset_0_0_0_1px_rgba(255,255,255,0.16)]">
          <m.div
            className="absolute inset-0 will-change-transform"
            style={
              motionOff
                ? undefined
                : { y: photoY, scale: photoScale, transformOrigin: position }
            }
          >
            <Image
              src={destination.image.src}
              alt={destination.image.alt}
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
              style={{ objectPosition: position }}
            />
            {destination.videoSrc ? (
              <video
                className="absolute inset-0 h-full w-full object-cover"
                style={{ objectPosition: position }}
                src={destination.videoSrc}
                muted
                loop
                playsInline
                autoPlay
                preload="metadata"
                aria-hidden
              />
            ) : null}
          </m.div>
          <m.div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[#17262C]"
            style={{ opacity: motionOff ? 0 : wash }}
          />
          <div
            className={cn(
              "pointer-events-none absolute inset-0",
              bahia
                ? "bg-[linear-gradient(180deg,rgba(23,38,44,0.18)_0%,rgba(23,38,44,0)_26%,rgba(23,38,44,0.08)_48%,rgba(23,38,44,0.36)_68%,rgba(23,38,44,0.78)_100%)]"
                : "bg-[linear-gradient(180deg,rgba(23,38,44,0.28)_0%,rgba(23,38,44,0.02)_30%,rgba(23,38,44,0.78)_62%,rgba(23,38,44,0.96)_100%)]",
            )}
          />
          <span className={cn(badgeGlass, "absolute left-3 top-3")}>★ {destination.rating.toFixed(1)}</span>
          <div className="relative flex flex-1 flex-col p-5 text-white">
            <h3
              className={cn(
                "mt-auto font-heading text-[1.75rem] font-medium leading-tight tracking-[-0.02em]",
                bahia && "[text-shadow:0_1px_12px_rgba(12,20,24,0.55)]",
              )}
            >
              {destination.name}
            </h3>
            <p
              className={cn(
                "mt-2 min-h-[4.5rem] text-sm leading-relaxed text-white/90",
                bahia && "[text-shadow:0_1px_10px_rgba(12,20,24,0.5)]",
              )}
            >
              {destination.description}
            </p>
            <div className="mt-auto shrink-0 pt-5">
              <p
                className={cn(
                  "border-t border-white/25 pt-4 text-sm tracking-wide text-white/80",
                  bahia && "[text-shadow:0_1px_8px_rgba(12,20,24,0.45)]",
                )}
              >
                {destination.duration}
              </p>
              <a
                href={waLink(destinationMessage(destination.name))}
                target="_blank"
                rel="noopener noreferrer"
                data-event="whatsapp_click"
                data-context="destination"
                className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-full bg-white text-sm font-medium tracking-[-0.01em] text-[#17262C] transition duration-300 ease-ios hover:-translate-y-0.5 hover:bg-[#F7F3EC]"
              >
                Preguntar por {destination.name}
              </a>
            </div>
          </div>
        </div>
      </m.div>
    </m.article>
  )
}

export default function Destinations() {
  const narrow = useNarrow()

  return (
    <section id="destinos" className="section-y bg-[#EFE9DE]">
      <div className="container-lm">
        <SectionHeading eyebrow="El mapa" title="Destinos que te enamorarán">
          Explora los rincones más hermosos del Pacífico colombiano, donde la naturaleza y la cultura se encuentran
          para crear experiencias únicas.
        </SectionHeading>

        <div className="mt-10 grid grid-cols-1 items-start gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-4">
          {destinations.map((destination, index) => (
            <DestinationCard key={destination.name} destination={destination} index={index} narrow={narrow} />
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
        <div aria-hidden className="h-[5.75rem] md:hidden" />
      </div>
    </section>
  )
}
