"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { animate, m, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { ease } from "@/lib/motion"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { cn } from "@/lib/utils"

const lines = ["Donde la selva", "se encuentra", "con las ballenas"]

const stats = [
  { value: 15, suffix: "+", label: "Destinos" },
  { value: 2000, suffix: "+", label: "Viajeros" },
  { value: 8, suffix: "", label: "Años" },
]

const HERO_MEDIA_VERSION = "3"
const HERO_START = 1.5
const posterAlt = "Ballena jorobada golpeando la superficie del mar con la cola"
const heroDesktopSrc = `/videos/hero-desktop.mp4?v=${HERO_MEDIA_VERSION}`
const heroMobileSrc = `/videos/hero-mobile.mp4?v=${HERO_MEDIA_VERSION}`
const heroDesktopPoster = `/videos/hero-desktop-poster.jpg?v=${HERO_MEDIA_VERSION}`
const heroMobilePoster = `/videos/hero-mobile-poster.jpg?v=${HERO_MEDIA_VERSION}`

function armInlineMuted(video: HTMLVideoElement) {
  video.defaultMuted = true
  video.muted = true
  video.volume = 0
  video.autoplay = true
  video.loop = true
  video.playsInline = true
  video.setAttribute("muted", "")
  video.setAttribute("playsinline", "")
  video.setAttribute("webkit-playsinline", "")
}

function introIsHolding() {
  if (document.documentElement.dataset.intro === "off") return false
  return Boolean(document.querySelector(".intro-loader"))
}

function bindHeroAutoplay(video: HTMLVideoElement) {
  let disposed = false
  let released = !introIsHolding()
  let parking = false
  let nudged = false
  let pauseRetries = 0

  const shown = () => video.getClientRects().length > 0

  const parkAtStart = () => {
    if (parking) return
    armInlineMuted(video)
    if (!video.paused) video.pause()
    if (video.readyState >= 1 && Math.abs(video.currentTime - HERO_START) > 0.08) {
      parking = true
      try {
        video.currentTime = HERO_START
      } catch {
        parking = false
      }
    }
  }

  const playFromStart = () => {
    if (disposed) return
    armInlineMuted(video)
    if (!shown()) {
      if (!video.paused) video.pause()
      return
    }
    const begin = () => {
      if (disposed || !released) return
      const pending = video.play()
      if (pending) pending.catch(() => {})
    }
    if (video.readyState >= 1 && Math.abs(video.currentTime - HERO_START) > 0.08) {
      const onSeeked = () => {
        video.removeEventListener("seeked", onSeeked)
        begin()
      }
      video.addEventListener("seeked", onSeeked)
      try {
        video.currentTime = HERO_START
      } catch {
        begin()
      }
      return
    }
    begin()
  }

  const tryPlay = () => {
    if (disposed) return
    if (!released) {
      parkAtStart()
      return
    }
    armInlineMuted(video)
    if (!shown()) {
      if (!video.paused) video.pause()
      return
    }
    if (!video.paused && !video.ended) return
    if (
      !nudged &&
      (video.networkState === HTMLMediaElement.NETWORK_EMPTY ||
        video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE)
    ) {
      nudged = true
      video.load()
      return
    }
    const pending = video.play()
    if (pending) pending.catch(() => {})
  }

  const release = () => {
    if (disposed || released) return
    released = true
    playFromStart()
  }

  const onPause = () => {
    if (disposed || !released || !shown() || pauseRetries >= 6) return
    pauseRetries += 1
    window.setTimeout(tryPlay, 150)
  }

  const onGesture = () => {
    if (disposed || !released || !shown()) return
    armInlineMuted(video)
    const pending = video.play()
    if (pending) pending.catch(() => {})
  }

  const onPlaying = () => {
    if (!released) {
      parkAtStart()
      return
    }
    pauseRetries = 0
  }

  const onReady = () => {
    if (!released) parkAtStart()
    else tryPlay()
  }

  const onSeeked = () => {
    parking = false
    if (!released && Math.abs(video.currentTime - HERO_START) > 0.08) parkAtStart()
  }

  const onTime = () => {
    if (!released && Math.abs(video.currentTime - HERO_START) > 0.12) parkAtStart()
  }

  const onMode = () => {
    nudged = false
    tryPlay()
  }

  video.addEventListener("loadedmetadata", onReady)
  video.addEventListener("loadeddata", onReady)
  video.addEventListener("canplay", onReady)
  video.addEventListener("canplaythrough", onReady)
  video.addEventListener("seeked", onSeeked)
  video.addEventListener("timeupdate", onTime)
  video.addEventListener("ended", tryPlay)
  video.addEventListener("pause", onPause)
  video.addEventListener("playing", onPlaying)

  window.addEventListener("pointerdown", onGesture, { passive: true })
  window.addEventListener("touchstart", onGesture, { passive: true })
  window.addEventListener("keydown", onGesture)
  window.addEventListener("pageshow", tryPlay)
  const onVisible = () => {
    if (document.visibilityState === "visible") tryPlay()
  }
  document.addEventListener("visibilitychange", onVisible)

  const mode = window.matchMedia("(min-width: 768px)")
  mode.addEventListener("change", onMode)
  window.addEventListener("lm-intro-done", release)
  const safety = window.setTimeout(release, 5200)
  const retries = [250, 1000, 2200].map((delay) => window.setTimeout(tryPlay, delay))
  if (released) playFromStart()
  else tryPlay()

  return () => {
    disposed = true
    video.removeEventListener("loadedmetadata", onReady)
    video.removeEventListener("loadeddata", onReady)
    video.removeEventListener("canplay", onReady)
    video.removeEventListener("canplaythrough", onReady)
    video.removeEventListener("seeked", onSeeked)
    video.removeEventListener("timeupdate", onTime)
    video.removeEventListener("ended", tryPlay)
    video.removeEventListener("pause", onPause)
    video.removeEventListener("playing", onPlaying)
    window.removeEventListener("pointerdown", onGesture)
    window.removeEventListener("touchstart", onGesture)
    window.removeEventListener("keydown", onGesture)
    window.removeEventListener("pageshow", tryPlay)
    document.removeEventListener("visibilitychange", onVisible)
    mode.removeEventListener("change", onMode)
    window.removeEventListener("lm-intro-done", release)
    window.clearTimeout(safety)
    retries.forEach((id) => window.clearTimeout(id))
  }
}

function HeroClip({ src, poster, media }: { src: string; poster: string; media: string }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    return bindHeroAutoplay(video)
  }, [])

  return (
    <video
      ref={ref}
      className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      disablePictureInPicture
      disableRemotePlayback
      aria-hidden="true"
      {...({ "webkit-playsinline": "" } as React.HTMLAttributes<HTMLVideoElement>)}
    >
      <source src={src} type="video/mp4" media={media} />
    </video>
  )
}

function useIntroClear() {
  const [clear, setClear] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const introOff = document.documentElement.dataset.intro === "off"
    const loader = document.querySelector(".intro-loader")

    if (reduced || introOff || !loader) {
      setClear(true)
      return
    }

    const done = () => setClear(true)
    window.addEventListener("lm-intro-exit", done)
    window.addEventListener("lm-intro-done", done)
    const safety = window.setTimeout(done, 5200)
    return () => {
      window.removeEventListener("lm-intro-exit", done)
      window.removeEventListener("lm-intro-done", done)
      window.clearTimeout(safety)
    }
  }, [])

  return clear
}

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const reduce = useReducedMotion()
  const introClear = useIntroClear()
  const ref = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(0)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.4 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (reduce !== false || !visible || !introClear) return
    const controls = animate(0, value, {
      duration: 1.8,
      ease: ease.luxury,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    })
    return () => controls.stop()
  }, [reduce, visible, introClear, value])

  const shown = reduce ? value : display

  return (
    <span ref={ref} className="tabular-nums">
      {shown.toLocaleString("es-CO")}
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
  const [reveal, setReveal] = useState<"pending" | "static" | "go">("pending")
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] })
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "2%"])
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.06])
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-4%"])
  const contentOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.28])
  const [desktop, setDesktop] = useState(false)
  const [motionReady, setMotionReady] = useState(false)
  const playIntro = reveal === "go"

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
    if (reduce || document.documentElement.dataset.intro === "off") {
      setReveal("static")
      return
    }
    window.addEventListener("lm-intro-exit", start)
    const safety = window.setTimeout(start, 5200)
    return () => {
      window.removeEventListener("lm-intro-exit", start)
      window.clearTimeout(safety)
    }
  }, [reduce])

  const desktopMediaStyle = motionReady && !reduce ? { y: mediaY, scale: mediaScale } : undefined

  return (
    <section id="inicio" ref={sectionRef} className="relative min-h-[100svh] overflow-hidden bg-ink text-white">
      {/* El fondo va en el HTML inicial y se reproduce también si el
          dispositivo pide menos movimiento. En móvil el video no queda
          dentro de un transform, porque eso puede congelar el primer fotograma. */}
      <div className="absolute -inset-[4%] md:hidden">
        <Image
          src={heroMobilePoster}
          alt={posterAlt}
          fill
          priority
          sizes="100vw"
          className="pointer-events-none object-cover"
        />
        <HeroClip src={heroMobileSrc} poster={heroMobilePoster} media="(max-width: 767px)" />
      </div>
      <m.div
        className={cn("absolute inset-0 hidden origin-center bg-ink md:block", !reduce && "scale-[1.08]")}
        style={desktopMediaStyle}
      >
        <Image
          src={heroDesktopPoster}
          alt={posterAlt}
          fill
          priority
          sizes="100vw"
          className="pointer-events-none object-cover"
        />
        <HeroClip src={heroDesktopSrc} poster={heroDesktopPoster} media="(min-width: 768px)" />
      </m.div>

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(23,38,44,0.42)_0%,rgba(23,38,44,0.05)_16%,rgba(23,38,44,0)_32%,rgba(23,38,44,0.28)_50%,rgba(23,38,44,0.66)_72%,rgba(23,38,44,0.88)_100%)] md:bg-[linear-gradient(180deg,rgba(23,38,44,0.46)_0%,rgba(23,38,44,0.08)_18%,rgba(23,38,44,0)_36%,rgba(23,38,44,0.12)_56%,rgba(23,38,44,0.62)_78%,rgba(23,38,44,0.88)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-[linear-gradient(180deg,rgba(23,38,44,0)_0%,rgba(23,38,44,0.28)_34%,rgba(23,38,44,0.55)_62%,rgba(23,38,44,0.72)_100%)] md:hidden" />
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

        <h1
          className="mt-4 max-w-full font-heading font-medium text-[2.6rem] leading-[1.02] tracking-[-0.022em] text-white min-[480px]:text-5xl md:mt-5 md:text-[clamp(3.25rem,6.2vw,5.5rem)] md:leading-[0.98] md:tracking-[-0.03em]"
          style={{ filter: "drop-shadow(0 1px 1px rgba(12,20,24,0.55)) drop-shadow(0 10px 18px rgba(12,20,24,0.42))" }}
        >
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
          <p
            className="text-[15px] leading-snug text-white sm:text-lg md:text-xl md:leading-relaxed"
            style={{ filter: "drop-shadow(0 1px 1px rgba(12,20,24,0.5)) drop-shadow(0 8px 14px rgba(12,20,24,0.4))" }}
          >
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

        <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-white/25 pt-4 [text-shadow:0_1px_10px_rgba(12,20,24,0.45)] sm:mt-8 sm:max-w-lg sm:gap-8 sm:pt-5">
          {stats.map((stat) => (
            <div key={stat.label} className="min-w-0">
              <dt className="font-heading text-[1.7rem] font-medium leading-none tracking-[-0.03em] text-white sm:text-4xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </dt>
              <dd className="mt-1.5 text-[11px] uppercase tracking-[0.16em] text-white/90 sm:text-xs">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </m.div>

      <div className="hero-scroll pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block" aria-hidden>
        <div className="relative h-10 w-px bg-white/40">
          <span className="hero-scroll-dot absolute left-1/2 top-0 h-1.5 w-1.5 rounded-full bg-white" />
        </div>
      </div>

    </section>
  )
}
