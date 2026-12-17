"use client"

import { m, useReducedMotion } from "framer-motion"
import { ease } from "@/lib/motion"
import { cn } from "@/lib/utils"

const viewport = { once: true, amount: 0.5 } as const

export function SectionHeading({
  eyebrow,
  title,
  children,
  light = false,
  align = "left",
  className,
}: {
  eyebrow?: string
  title: string
  children?: React.ReactNode
  light?: boolean
  align?: "left" | "center"
  className?: string
}) {
  const reduce = useReducedMotion()
  const enter = (delay: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport,
    transition: { duration: reduce ? 0.2 : 0.7, ease: ease.luxury, delay: reduce ? 0 : delay },
  })

  return (
    <div className={cn(align === "center" && "text-center", className)}>
      {eyebrow ? (
        <m.p
          {...enter(0)}
          className={cn(
            "mb-3 text-[11px] font-medium uppercase tracking-[0.22em]",
            light ? "text-sun" : "text-turquoise-ink",
          )}
        >
          {eyebrow}
        </m.p>
      ) : null}
      <m.h2 {...enter(0.08)} className={cn("type-h2 font-heading font-normal", light ? "text-white" : "text-ink")}>
        {title}
      </m.h2>
      {children ? (
        <m.p
          {...enter(0.16)}
          className={cn(
            "mt-4 max-w-[60ch] text-lg leading-relaxed",
            light ? "text-white/80" : "text-ink-muted",
            align === "center" && "mx-auto",
          )}
        >
          {children}
        </m.p>
      ) : null}
    </div>
  )
}
