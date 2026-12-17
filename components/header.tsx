"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Menu, X, Phone, Mail } from "lucide-react"
import { AnimatePresence, m, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion"
import { EMAIL, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site"
import { ease } from "@/lib/motion"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Tours", href: "#tours" },
  { name: "Destinos", href: "#destinos" },
  { name: "Cultura", href: "#cultura" },
  { name: "Paquetes", href: "#paquetes" },
  { name: "Blog", href: "#blog" },
  { name: "Contacto", href: "#contacto" },
]

export default function Header() {
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [active, setActive] = useState("tours")
  const [shareLogo, setShareLogo] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0
    const hero = document.getElementById("inicio")
    const threshold = (hero?.offsetHeight ?? window.innerHeight) * 0.8
    setSolid(latest > threshold)
    if (open || latest < 40) {
      setHidden(false)
      return
    }
    if (latest > previous + 8) setHidden(true)
    else if (latest < previous - 8) setHidden(false)
  })

  useEffect(() => {
    const enable = () => setShareLogo(true)
    try {
      if (sessionStorage.getItem("lm-intro-seen") === "1") setShareLogo(true)
    } catch {
      setShareLogo(true)
    }
    window.addEventListener("lm-intro-exit", enable)
    window.addEventListener("lm-intro-done", enable)
    return () => {
      window.removeEventListener("lm-intro-exit", enable)
      window.removeEventListener("lm-intro-done", enable)
    }
  }, [])

  useEffect(() => {
    const nodes = navigation
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((node): node is HTMLElement => Boolean(node))
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setActive(visible.target.id)
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0.1, 0.3, 0.6] },
    )
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <m.header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-500 ease-luxury",
        solid
          ? "border-b border-[#17262C]/[.08] bg-[#F7F3EC]/[.85] shadow-[0_8px_30px_-12px_rgba(23,38,44,0.12)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
      animate={{ y: hidden && !open ? "-100%" : "0%" }}
      transition={{ duration: reduce ? 0.15 : 0.3, ease: ease.standard }}
    >
      <div className="container-lm flex h-20 items-center justify-between gap-4">
        <a href="#inicio" className="relative z-10 shrink-0" aria-label="Viajeros L&M, inicio">
          <m.span
            layoutId={shareLogo ? "lm-logo" : undefined}
            className={cn(
              "inline-flex items-center rounded-full",
              solid ? "" : "bg-sand/95 px-3 py-1.5",
            )}
          >
            <Image
              src="/images/logo-lm.png"
              alt="Viajeros L&M"
              width={954}
              height={412}
              priority
              className="h-10 w-auto md:h-12"
            />
          </m.span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Secciones">
          {navigation.map((item) => {
            const id = item.href.slice(1)
            const current = active === id
            return (
              <a
                key={item.name}
                href={item.href}
                aria-current={current ? "true" : undefined}
                className={cn(
                  "group relative text-[15px] font-medium transition-colors duration-200",
                  solid ? "text-ink" : "text-white",
                )}
              >
                {item.name}
                <span
                  className={cn(
                    "absolute -bottom-1 left-0 h-px w-full origin-left bg-turquoise transition-transform duration-200 ease-standard",
                    current ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                  )}
                />
              </a>
            )
          })}
        </nav>

        <div className="hidden lg:block">
          <WhatsAppButton context={{ kind: "general" }} className="h-11" />
        </div>

        <button
          type="button"
          className={cn(
            "grid h-11 w-11 place-items-center rounded-full border lg:hidden",
            solid ? "border-line text-ink" : "border-white/40 bg-sand/95 text-ink",
          )}
          aria-expanded={open}
          aria-controls="menu-movil"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <m.div
            id="menu-movil"
            className="fixed inset-0 z-50 flex flex-col bg-ink px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-6 text-sand lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.15 : 0.3 }}
          >
            <div className="flex items-center justify-between">
              <Image src="/images/logo-lm.png" alt="" width={954} height={412} className="h-10 w-auto rounded-full bg-sand px-3 py-1" />
              <button
                type="button"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/20"
                onClick={() => setOpen(false)}
              >
                <X className="h-5 w-5" />
                <span className="sr-only">Cerrar menú</span>
              </button>
            </div>
            <nav className="mt-12 flex flex-1 flex-col gap-2" aria-label="Secciones">
              {navigation.map((item, index) => (
                <m.a
                  key={item.name}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={reduce ? false : { opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: reduce ? 0 : index * 0.05, duration: 0.4, ease: ease.editorial }}
                  className="font-heading text-[32px] leading-tight text-sand"
                >
                  {item.name}
                </m.a>
              ))}
            </nav>
            <div className="space-y-3">
              <WhatsAppButton context={{ kind: "general" }} className="w-full" />
              <a href={`tel:${PHONE_TEL}`} className="flex h-11 items-center gap-2 text-sm text-sand/80">
                <Phone className="h-4 w-4 text-turquoise" />
                {PHONE_DISPLAY}
              </a>
              <a href={`mailto:${EMAIL}`} className="flex h-11 items-center gap-2 text-sm text-sand/80">
                <Mail className="h-4 w-4 text-turquoise" />
                {EMAIL}
              </a>
            </div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </m.header>
  )
}
