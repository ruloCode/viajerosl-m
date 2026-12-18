"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Image from "next/image"
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { destinations, type Destination } from "@/lib/data"
import { cardHidden, cardShown, cardTransition } from "@/lib/motion"
import { destinationMessage, waLink } from "@/lib/site"
import { badgeGlass } from "@/lib/surfaces"
import { SectionHeading } from "@/components/section-heading"
import { cn } from "@/lib/utils"

function useAllowVideo() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return mounted
}

function useNarrow() {
  const [narrow, setNarrow] = useState(false)

  useEffect(() => {
    const media = window.matchMedia("(max-width: 1023px)")
    const update = () => setNarrow(media.matches)
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])

  return narrow
}

function useFinePointer() {
  const [fine, setFine] = useState(false)

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)")
    const update = () => setFine(media.matches)
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])

  return fine
}

function useActiveCard(narrow: boolean, paused: boolean) {
  const nodes = useRef(new Map<string, HTMLElement>())
  const [scrollActive, setScrollActive] = useState<string | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)

  useEffect(() => {
    if (paused) return
    let frame = 0
    const measure = () => {
      frame = 0
      const mid = window.innerHeight / 2
      const ranked: { id: string; dist: number; ratio: number }[] = []
      nodes.current.forEach((element, id) => {
        const rect = element.getBoundingClientRect()
        if (rect.height === 0) return
        const visible = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0)
        if (visible <= 0) return
        ranked.push({
          id,
          dist: Math.abs(rect.top + rect.height / 2 - mid),
          ratio: visible / rect.height,
        })
      })
      ranked.sort((a, b) => a.dist - b.dist)
      const best = ranked[0]
      const second = ranked[1]
      const tied = Boolean(second && Math.abs(second.dist - best.dist) < 48 && second.ratio > 0.45)
      const next =
        best && best.ratio >= 0.45 && best.dist < window.innerHeight * (narrow ? 0.36 : 0.3) && (narrow || !tied)
          ? best.id
          : null
      setScrollActive((current) => (current === next ? current : next))
    }
    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(measure)
    }
    measure()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [narrow, paused])

  const register = useCallback((id: string, node: HTMLElement | null) => {
    if (node) nodes.current.set(id, node)
    else nodes.current.delete(id)
  }, [])

  return { scrollActive, hovered, setHovered, register }
}

function DestinationVideo({ src, poster, active }: { src: string; poster?: string; active: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    video.defaultMuted = true
    video.muted = true
    if (!active) {
      video.pause()
      return
    }
    const pending = video.play()
    if (pending) pending.catch(() => {})
  }, [active])

  return (
    <video
      ref={ref}
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-ios",
        active ? "opacity-100" : "opacity-0",
      )}
      style={{ objectPosition: "center" }}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden
    />
  )
}

function DestinationCard({
  destination,
  index,
  narrow,
  active,
  onHover,
  register,
  allowVideo,
}: {
  destination: Destination
  index: number
  narrow: boolean
  active: boolean
  onHover: (id: string | null) => void
  register: (id: string, node: HTMLElement | null) => void
  allowVideo: boolean
}) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    register(destination.name, ref.current)
    return () => register(destination.name, null)
  }, [destination.name, register])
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
      onMouseEnter={() => onHover(destination.name)}
      onMouseLeave={() => onHover(null)}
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
          </m.div>
          {destination.videoSrc && allowVideo ? (
            <DestinationVideo src={destination.videoSrc} poster={destination.videoPoster} active={active} />
          ) : null}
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
                className="mt-4 inline-flex min-h-11 h-12 w-full items-center justify-center rounded-full bg-white text-sm font-medium tracking-[-0.01em] text-[#17262C] transition duration-300 ease-ios hover:-translate-y-0.5 hover:bg-[#F7F3EC]"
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
  const reduce = useReducedMotion()
  const allowVideo = useAllowVideo()
  const fine = useFinePointer()
  const playback = useActiveCard(narrow, !allowVideo || narrow)
  const scroller = useRef<HTMLDivElement>(null)
  const holdUntil = useRef(0)
  const [carouselActive, setCarouselActive] = useState(destinations[0].name)
  const [autoName, setAutoName] = useState(destinations[0].name)

  useEffect(() => {
    if (!narrow) return
    const node = scroller.current
    if (!node) return
    const measure = () => {
      const mid = node.scrollLeft + node.clientWidth / 2
      let best = destinations[0].name
      let bestDist = Number.POSITIVE_INFINITY
      destinations.forEach((destination, index) => {
        const card = node.children[index] as HTMLElement | undefined
        if (!card) return
        const center = card.offsetLeft + card.offsetWidth / 2
        const dist = Math.abs(center - mid)
        if (dist < bestDist) {
          bestDist = dist
          best = destination.name
        }
      })
      setCarouselActive(best)
    }
    const hold = () => {
      holdUntil.current = performance.now() + 7000
    }
    measure()
    node.addEventListener("scroll", measure, { passive: true })
    node.addEventListener("pointerdown", hold)
    node.addEventListener("touchstart", hold, { passive: true })
    return () => {
      node.removeEventListener("scroll", measure)
      node.removeEventListener("pointerdown", hold)
      node.removeEventListener("touchstart", hold)
    }
  }, [narrow])

  useEffect(() => {
    if (reduce) return
    const timer = window.setInterval(() => {
      if (performance.now() < holdUntil.current) return
      if (narrow) {
        const node = scroller.current
        if (!node) return
        const current = destinations.findIndex((destination) => destination.name === carouselActive)
        const next = (current + 1) % destinations.length
        const card = node.children[next] as HTMLElement | undefined
        if (!card) return
        node.scrollTo({ left: card.offsetLeft - (node.clientWidth - card.offsetWidth) / 2, behavior: "smooth" })
        return
      }
      if (fine && playback.hovered) return
      setAutoName((current) => {
        const index = destinations.findIndex((destination) => destination.name === current)
        return destinations[(index + 1) % destinations.length].name
      })
    }, 4500)
    return () => window.clearInterval(timer)
  }, [narrow, reduce, fine, playback.hovered, carouselActive])

  const playing = !allowVideo
    ? null
    : narrow
      ? carouselActive
      : fine && playback.hovered
        ? playback.hovered
        : reduce
          ? playback.scrollActive
          : autoName

  return (
    <section id="destinos" className="bg-[#EFE9DE] py-12 md:py-14">
      <div className="container-lm">
        <SectionHeading eyebrow="El mapa" title="Destinos que te enamorarán">
          Explora los rincones más hermosos del Pacífico colombiano, donde la naturaleza y la cultura se encuentran
          para crear experiencias únicas.
        </SectionHeading>

        {narrow ? (
          <div
            ref={scroller}
            className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 no-scrollbar"
            aria-label="Destinos"
          >
            {destinations.map((destination, index) => (
              <div key={destination.name} className="w-[86%] shrink-0 snap-center md:w-[46%]">
                <DestinationCard
                  destination={destination}
                  index={index}
                  narrow={narrow}
                  active={playing === destination.name}
                  allowVideo={allowVideo}
                  register={playback.register}
                  onHover={() => {}}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-6">
            <div className="mb-3 flex justify-end gap-2">
              <button
                type="button"
                aria-label="Destino anterior"
                className="grid h-11 w-11 place-items-center rounded-full border border-[#17262C]/15 bg-white text-ink"
                onClick={() => {
                  holdUntil.current = performance.now() + 7000
                  setAutoName((current) => {
                    const index = destinations.findIndex((destination) => destination.name === current)
                    return destinations[(index + destinations.length - 1) % destinations.length].name
                  })
                }}
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Destino siguiente"
                className="grid h-11 w-11 place-items-center rounded-full border border-[#17262C]/15 bg-white text-ink"
                onClick={() => {
                  holdUntil.current = performance.now() + 7000
                  setAutoName((current) => {
                    const index = destinations.findIndex((destination) => destination.name === current)
                    return destinations[(index + 1) % destinations.length].name
                  })
                }}
              >
                →
              </button>
            </div>
            <div
              className="grid grid-cols-4 items-start gap-4"
              onPointerDown={(event) => {
                event.currentTarget.dataset.dragX = String(event.clientX)
              }}
              onPointerUp={(event) => {
                const start = Number(event.currentTarget.dataset.dragX || event.clientX)
                const delta = event.clientX - start
                if (Math.abs(delta) < 40) return
                holdUntil.current = performance.now() + 7000
                setAutoName((current) => {
                  const index = destinations.findIndex((destination) => destination.name === current)
                  const next = delta < 0 ? index + 1 : index - 1
                  return destinations[(next + destinations.length) % destinations.length].name
                })
              }}
            >
              {destinations.map((destination, index) => (
                <DestinationCard
                  key={destination.name}
                  destination={destination}
                  index={index}
                  narrow={false}
                  active={playing === destination.name}
                  allowVideo={allowVideo}
                  register={playback.register}
                  onHover={(id) => {
                    if (!fine) return
                    playback.setHovered(id)
                  }}
                />
              ))}
            </div>
          </div>
        )}
        <p className="mt-8 text-sm text-ink-muted">
          También salimos hacia Nuquí y El Valle.{" "}
          <a
            className="font-medium text-turquoise-ink underline decoration-turquoise-ink/70 underline-offset-4"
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
