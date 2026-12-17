"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { animate, m, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { Play } from "lucide-react"
import { heroImage } from "@/lib/data"
import { ease } from "@/lib/motion"
import { YOUTUBE_ID } from "@/lib/site"
import { WhatsAppButton } from "@/components/whatsapp-button"

const lines = ["Donde la selva", "se encuentra", "con las ballenas"]

const stats = [
  { value: 15, suffix: "+", label: "Destinos" },
  { value: 2000, suffix: "+", label: "Viajeros" },
  { value: 8, suffix: "", label: "Años" },
]

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(value)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    if (!reduce) setDisplay(0)
  }, [reduce, value])

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStarted(true)
      },
      { threshold: 0.6 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!started || reduce) return
    const controls = animate(0, value, {
      duration: 1.2,
      ease: ease.editorial,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    })
    return () => controls.stop()
  }, [started, reduce, value])

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString("es-CO")}
      {suffix}
    </span>
  )
}

export default function Hero() {
  const reduce = useReducedMotion()
  const [showVideo, setShowVideo] = useState(false)
  const [reveal, setReveal] = useState<"pending" | "static" | "go">("pending")
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] })
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.08, 1])
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-6%"])
  const contentOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.2])
  const [desktop, setDesktop] = useState(false)
  const [motionReady, setMotionReady] = useState(false)

  useEffect(() => {
    setMotionReady(true)
  }, [])

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)")
    const update = () => setDesktop(media.matches)
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])

  useEffect(() => {
    const start = () => setReveal("go")
    let seen = false
    try {
      seen = sessionStorage.getItem("lm-intro-seen") === "1"
    } catch {
      seen = true
    }
    if (seen || reduce || document.documentElement.dataset.intro === "off") {
      setReveal("static")
      return
    }
    window.addEventListener("lm-intro-exit", start)
    const safety = window.setTimeout(start, 1600)
    return () => {
      window.removeEventListener("lm-intro-exit", start)
      window.clearTimeout(safety)
    }
  }, [reduce])

  useEffect(() => {
    if (!showVideo) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowVideo(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [showVideo])

  return (
    <section id="inicio" ref={sectionRef} className="relative min-h-[88svh] overflow-hidden bg-ink md:min-h-[92svh]">
      <m.div
        className="absolute inset-0"
        style={!motionReady || reduce ? undefined : desktop ? { y: imageY, scale: imageScale } : { scale: imageScale }}
      >
        <Image
          src={heroImage.src}
          alt={heroImage.alt}
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: heroImage.position }}
        />
      </m.div>
      <div className="absolute inset-0 bg-ink/45" />

      <m.div
        className="container-lm relative flex min-h-[88svh] flex-col justify-end pb-16 pt-28 md:min-h-[92svh] md:pb-20"
        style={!motionReady || reduce || !desktop ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <p className="text-[15px] text-white">Pacífico colombiano, Valle del Cauca</p>
        <h1 className="type-display mt-3 max-w-[12ch] font-heading font-normal text-white">
          {lines.map((line, index) => (
            <span key={line} className="block overflow-hidden">
              {reveal === "go" ? (
                <m.span
                  className="block"
                  initial={reduce ? { opacity: 0 } : { y: "110%" }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: reduce ? 0.2 : 0.7, ease: ease.editorial, delay: index * 0.09 }}
                >
                  {line}
                </m.span>
              ) : (
                <span className="block">{line}</span>
              )}
            </span>
          ))}
        </h1>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-white/90 md:text-xl">
          Vive experiencias únicas en Juanchaco, Bahía Málaga y los destinos más espectaculares del Pacífico. Cultura,
          naturaleza y aventura te esperan.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <WhatsAppButton context={{ kind: "general" }} className="w-full sm:w-auto" />
          <a
            href="#tours"
            className="inline-flex h-12 w-full items-center justify-center rounded-full border border-white px-5 text-base font-medium text-white transition duration-200 ease-standard hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto"
          >
            Ver tours
          </a>
          <button
            type="button"
            onClick={() => setShowVideo(true)}
            className="inline-flex h-12 items-center justify-center gap-2 text-base text-white underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Play className="h-4 w-4" aria-hidden />
            Ver video
          </button>
        </div>
        <dl className="mt-10 grid max-w-xl grid-cols-3 divide-x divide-white/30 border-t border-white/30 pt-4 text-white">
          {stats.map((stat) => (
            <div key={stat.label} className="px-3 first:pl-0">
              <dt className="font-heading text-3xl font-normal md:text-4xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </dt>
              <dd className="mt-1 text-sm text-white/80">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </m.div>

      {reduce ? null : (
        <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block" aria-hidden>
          <div className="relative h-10 w-px bg-white/40">
            <m.span
              className="absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-white"
              animate={{ y: [0, 28, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </div>
      )}

      {showVideo ? (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Video del Pacífico colombiano"
          onClick={() => setShowVideo(false)}
        >
          <div className="relative w-full max-w-4xl" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              onClick={() => setShowVideo(false)}
              className="absolute -top-12 right-0 h-11 rounded-full px-4 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              autoFocus
            >
              Cerrar
            </button>
            <div className="relative w-full overflow-hidden rounded-brand bg-ink pt-[56.25%]">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}?autoplay=1&start=6`}
                title="Pacífico colombiano, Viajeros L&M"
                className="absolute inset-0 h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  )
}
