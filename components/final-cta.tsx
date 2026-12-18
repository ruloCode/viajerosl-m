"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { nightImage } from "@/lib/data"
import { ease } from "@/lib/motion"
import { ctaGlow } from "@/lib/surfaces"
import { EMAIL, PHONE_DISPLAY } from "@/lib/site"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { cn } from "@/lib/utils"

function WaterGlow() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [trail, setTrail] = useState(false)

  useEffect(() => {
    setTrail(!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  }, [])

  useEffect(() => {
    if (!trail) return
    const canvas = canvasRef.current
    const section = canvas?.closest("section")
    if (!canvas || !section) return
    const context = canvas.getContext("2d")
    if (!context) return

    const points: { x: number; y: number; t: number }[] = []
    let frame = 0
    let running = false

    const resize = () => {
      const rect = section.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.round(rect.width * dpr))
      canvas.height = Math.max(1, Math.round(rect.height * dpr))
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const paint = (now: number) => {
      running = false
      const rect = section.getBoundingClientRect()
      context.clearRect(0, 0, rect.width, rect.height)
      const fresh = points.filter((point) => now - point.t < 560)
      points.length = 0
      points.push(...fresh)
      fresh.forEach((point) => {
        const age = (now - point.t) / 560
        const alpha = (1 - age) * 0.32
        const radius = 28 + (1 - age) * 86
        const glow = context.createRadialGradient(point.x, point.y, 0, point.x, point.y, radius)
        glow.addColorStop(0, `rgba(214, 255, 252, ${alpha})`)
        glow.addColorStop(0.42, `rgba(0, 188, 198, ${alpha * 0.5})`)
        glow.addColorStop(1, "rgba(0, 110, 150, 0)")
        context.fillStyle = glow
        context.beginPath()
        context.arc(point.x, point.y, radius, 0, Math.PI * 2)
        context.fill()
      })
      const card = section.querySelector("[data-cta-card]")
      if (card) {
        const cardRect = card.getBoundingClientRect()
        context.globalCompositeOperation = "destination-out"
        context.fillStyle = "#000"
        context.beginPath()
        context.roundRect(cardRect.left - rect.left, cardRect.top - rect.top, cardRect.width, cardRect.height, 16)
        context.fill()
        context.globalCompositeOperation = "source-over"
      }
      if (points.length) schedule()
    }

    const schedule = () => {
      if (running) return
      running = true
      frame = window.requestAnimationFrame(paint)
    }

    const add = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect()
      points.push({ x: event.clientX - rect.left, y: event.clientY - rect.top, t: performance.now() })
      if (points.length > 16) points.shift()
      schedule()
    }

    resize()
    section.addEventListener("pointerdown", add)
    section.addEventListener("pointermove", add)
    window.addEventListener("resize", resize)
    return () => {
      window.cancelAnimationFrame(frame)
      section.removeEventListener("pointerdown", add)
      section.removeEventListener("pointermove", add)
      window.removeEventListener("resize", resize)
    }
  }, [trail])

  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_70%,rgba(126,236,232,0.2),transparent_38%)]"
      />
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden />
    </>
  )
}

export default function FinalCta() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"])

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#17262C] py-24 text-white md:py-32">
      <m.div className="absolute inset-x-0 -bottom-[12%] -top-[12%]" style={reduce ? undefined : { y }}>
        <Image
          src={nightImage.src}
          alt={nightImage.alt}
          fill
          placeholder="blur"
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: nightImage.position ?? "center" }}
        />
      </m.div>
      <div className="absolute inset-0 bg-[#17262C]/[.62]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.18),transparent_52%),radial-gradient(ellipse_at_bottom_left,rgba(0,178,172,0.16),transparent_46%)]" />
      <WaterGlow />
      <div className="container-lm relative">
        <m.div
          data-cta-card
          className="max-w-xl rounded-brand border border-white/[.12] bg-white/[0.06] p-8 backdrop-blur-md md:p-10"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reduce ? 0.2 : 0.7, ease: ease.luxury }}
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-sun">El siguiente viaje</p>
          <h2 className="type-h2 mt-3 max-w-[14ch] font-heading font-normal">¿Listo para el Pacífico?</h2>
          <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-white/[.85]">
            Creamos experiencias a tu medida: grupos familiares, celebraciones y viajes que combinan selva, mar y cultura.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <WhatsAppButton context={{ kind: "general" }} className={cn("w-full sm:w-auto", ctaGlow)} />
            <a href={`mailto:${EMAIL}`} className="inline-flex h-12 items-center text-white underline-offset-4 hover:underline">
              Escríbenos: {EMAIL}
            </a>
          </div>
          <p className="mt-4 text-sm tabular-nums text-white/70">{PHONE_DISPLAY}</p>
        </m.div>
      </div>
    </section>
  )
}
