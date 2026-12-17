"use client"

import { m, useReducedMotion } from "framer-motion"
import { ease, viewport } from "@/lib/motion"
import { cn } from "@/lib/utils"

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const reduce = useReducedMotion()

  return (
    <m.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: reduce ? 0.2 : 0.7, ease: ease.editorial, delay }}
    >
      {children}
    </m.div>
  )
}
