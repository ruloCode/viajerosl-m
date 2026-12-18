"use client"

import { m, useReducedMotion } from "framer-motion"
import { cardHidden, cardShown, cardTransition, cardViewport } from "@/lib/motion"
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

  return (
    <m.div
      className={cn("h-full min-w-0", className)}
      initial={reduce ? { opacity: 0 } : cardHidden}
      whileInView={cardShown}
      viewport={cardViewport}
      transition={cardTransition(reduce, index, columns)}
    >
      {children}
    </m.div>
  )
}

export function cardHoverClass(className?: string) {
  return cn(cardSurface, cardHover, className)
}
