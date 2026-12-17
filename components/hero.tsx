"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { animate, m, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { Play } from "lucide-react"
import { ease } from "@/lib/motion"
import { YOUTUBE_ID } from "@/lib/site"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { cn } from "@/lib/utils"

const lines = ["Donde la selva", "se encuentra", "con las ballenas"]

const stats = [
  { value: 15, suffix: "+", label: "Destinos" },
  { value: 2000, suffix: "+", label: "Viajeros" },
  { value: 8, suffix: "", label: "Años" },
]

const HERO_MEDIA_VERSION = "2"
const posterAlt = "Ballena jorobada golpeando la superficie del mar con la cola"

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

function Rise({
  play,
  delay,
  className,
  children,
}: {
  play: boolean
  delay: number
  className?: string
  children: React.ReactNode
}) {
  if (!play) return <div className={className}>{children}</div>
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: ease.editorial, delay }}
    >
      {children}
    </m.div>
  )
}

export default function Hero() {
  const reduce = useReducedMotion()
  const [showVideo, setShowVideo] = useState(false)
  const [reveal, setReveal] = useState<"pending" | "static" | "go">("pending")
  const sectionRef = useRef<HTMLElement>(null)
  const videoButtonRef = useRef<HTMLButtonElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] })
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "2%"])
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.06])
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-4%"])
  const contentOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.28])
  const [desktop, setDesktop] = useState(false)
  const [motionReady, setMotionReady] = useState(false)
  const playIntro = reveal === "go"
  const showBackgroundVideo = motionReady && !reduce
  const backgroundSrc = desktop
    ? `/videos/hero-desktop.mp4?v=${HERO_MEDIA_VERSION}`
    : `/videos/hero-mobile.mp4?v=${HERO_MEDIA_VERSION}`
  const backgroundPoster = desktop
    ? `/videos/hero-desktop-poster.jpg?v=${HERO_MEDIA_VERSION}`
    : `/videos/hero-mobile-poster.jpg?v=${HERO_MEDIA_VERSION}`

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)")
    const update = () => setDesktop(media.matches)
    update()
    setMotionReady(true)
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
    if (!showBackgroundVideo) return
    const video = videoRef.current
    if (!video) return

    const tryPlay = () => {
      video.muted = true
      void video.play().catch(() => {})
    }

    tryPlay()

    const onGesture = () => {
      tryPlay()
      window.removeEventListener("touchstart", onGesture)
      window.removeEventListener("pointerdown", onGesture)
    }

    window.addEventListener("touchstart", onGesture, { passive: true })
    window.addEventListener("pointerdown", onGesture, { passive: true })
    return () => {
      window.removeEventListener("touchstart", onGesture)
      window.removeEventListener("pointerdown", onGesture)
    }
  }, [showBackgroundVideo, backgroundSrc])

  useEffect(() => {
    if (!showVideo) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowVideo(false)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener("keydown", onKey)
    }
  }, [showVideo])

  const closeVideo = () => {
    setShowVideo(false)
    videoButtonRef.current?.focus()
  }

  const mediaStyle =
    !motionReady || reduce ? undefined : desktop ? { y: mediaY, scale: mediaScale } : { scale: mediaScale }

  return (
    <section id="inicio" ref={sectionRef} className="relative min-h-[100svh] overflow-hidden bg-ink text-white">
      <m.div
        className={cn("absolute inset-0 origin-center bg-ink", !reduce && "scale-[1.08]")}
        style={mediaStyle}
      >
        <Image
          src={`/videos/hero-desktop-poster.jpg?v=${HERO_MEDIA_VERSION}`}
          alt={posterAlt}
          fill
          priority
          sizes="100vw"
          className="pointer-events-none hidden object-cover md:block"
        />
        <Image
          src={`/videos/hero-mobile-poster.jpg?v=${HERO_MEDIA_VERSION}`}
          alt={posterAlt}
          fill
          priority
          sizes="100vw"
          className="pointer-events-none block object-cover md:hidden"
        />
        {showBackgroundVideo ? (
          <video
            key={backgroundSrc}
            ref={videoRef}
            src={backgroundSrc}
            poster={backgroundPoster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />
        ) : null}
      </m.div>

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(23,38,44,0.46)_0%,rgba(23,38,44,0.08)_18%,rgba(23,38,44,0)_36%,rgba(23,38,44,0.12)_56%,rgba(23,38,44,0.62)_78%,rgba(23,38,44,0.88)_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(23,38,44,0.72)_0%,rgba(23,38,44,0.34)_30%,rgba(23,38,44,0.08)_58%,transparent_78%)]" />

      <m.div
        className="container-lm relative flex min-h-[100svh] flex-col justify-end pb-[max(4rem,env(safe-area-inset-bottom))] pt-24 md:pb-20 md:pt-28"
        style={!motionReady || reduce || !desktop ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <Rise play={playIntro} delay={0.02}>
          <p className="inline-flex max-w-full items-center rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-md sm:text-[11px] sm:tracking-[0.2em]">
            Pacífico colombiano
            <span aria-hidden className="mx-2 text-white/55">
              ·
            </span>
            Bahía Málaga
          </p>
        </Rise>

        <h1 className="mt-4 max-w-full font-heading font-medium text-[2.6rem] leading-[1.02] tracking-[-0.022em] text-white min-[480px]:text-5xl md:mt-5 md:text-[clamp(3.25rem,6.2vw,5.5rem)] md:leading-[0.98] md:tracking-[-0.03em]">
          {lines.map((line, index) => (
            <span key={line} className="block overflow-hidden">
              {playIntro ? (
                <m.span
                  className="block whitespace-nowrap"
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.75, ease: ease.editorial, delay: 0.08 + index * 0.09 }}
                >
                  {line}
                </m.span>
              ) : (
                <span className="block whitespace-nowrap">{line}</span>
              )}
            </span>
          ))}
        </h1>

        <Rise play={playIntro} delay={0.38} className="mt-4 max-w-[34ch] md:mt-5 md:max-w-[40ch]">
          <p className="text-[15px] leading-snug text-white/90 sm:text-lg md:text-xl md:leading-relaxed">
            La selva llega al mar. Ballenas, manglares y cultura viva.
          </p>
        </Rise>

        <Rise play={playIntro} delay={0.48} className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center md:mt-8">
          <WhatsAppButton
            context={{ kind: "general" }}
            className="h-12 w-full bg-coral px-6 text-white shadow-[0_12px_32px_-14px_rgba(200,67,26,0.9)] hover:bg-coral-600 sm:w-auto md:h-14 md:px-8 md:text-lg"
          />
          <a
            href="#tours"
            className="inline-flex h-12 w-full items-center justify-center rounded-full border border-white/40 bg-white/10 px-6 text-base font-medium text-white backdrop-blur-md transition duration-200 ease-standard hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto md:h-14 md:px-7"
          >
            Ver tours
          </a>
        </Rise>

        <Rise play={playIntro} delay={0.56}>
          <button
            ref={videoButtonRef}
            type="button"
            onClick={() => setShowVideo(true)}
            className="mt-3 inline-flex h-11 items-center gap-2 rounded-full pr-3 text-sm text-white/80 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span className="grid h-7 w-7 place-items-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm">
              <Play className="h-3.5 w-3.5" aria-hidden />
            </span>
            Ver video completo
          </button>
        </Rise>

        <Rise play={playIntro} delay={0.64}>
          <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-white/25 pt-4 sm:mt-8 sm:max-w-lg sm:gap-8 sm:pt-5">
            {stats.map((stat) => (
              <div key={stat.label} className="min-w-0">
                <dt className="font-heading text-[1.7rem] font-medium leading-none text-white sm:text-4xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </dt>
                <dd className="mt-1.5 text-[11px] uppercase tracking-[0.14em] text-white/75 sm:text-xs">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </Rise>
      </m.div>

      <div className="hero-scroll pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block" aria-hidden>
        <div className="relative h-10 w-px bg-white/40">
          <span className="hero-scroll-dot absolute left-1/2 top-0 h-1.5 w-1.5 rounded-full bg-white" />
        </div>
      </div>

      {showVideo ? (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Video del Pacífico colombiano"
          onClick={closeVideo}
        >
          <div className="relative w-full max-w-4xl" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              onClick={closeVideo}
              className="absolute -top-12 right-0 h-11 rounded-full px-4 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              autoFocus
            >
              Cerrar
            </button>
            <div className="relative w-full overflow-hidden rounded-brand bg-ink pt-[56.25%]">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                title="Pacífico colombiano, Viajeros L&M"
                className="absolute inset-0 h-full w-full"
                referrerPolicy="strict-origin-when-cross-origin"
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
