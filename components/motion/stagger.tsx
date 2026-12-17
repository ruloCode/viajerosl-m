"use client"

import { m, useReducedMotion } from "framer-motion"
import { cardViewport, ease } from "@/lib/motion"
import { cardHover, cardSurface } from "@/lib/surfaces"
import { cn } from "@/lib/utils"

export function CardReveal({
  children,
  className,
  index = 0,
  columns = 3,
}: {
  children: React.ReactNode
  className?: string
  index?: number
  columns?: number
}) {
  const reduce = useReducedMotion()
  const span = Math.max(1, columns)

  return (
    <m.div
      className={cn("h-full", className)}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 32, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={cardViewport}
      transition={{
        duration: reduce ? 0.2 : 0.7,
        ease: ease.luxury,
        delay: reduce ? 0 : (index % span) * 0.07,
      }}
    >
      {children}
    </m.div>
  )
}

export function cardHoverClass(className?: string) {
  return cn(cardSurface, cardHover, className)
}
