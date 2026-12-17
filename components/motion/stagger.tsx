"use client"

import { Children } from "react"
import { m, useReducedMotion } from "framer-motion"
import { ease, viewport } from "@/lib/motion"
import { cn } from "@/lib/utils"

export function Stagger({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const reduce = useReducedMotion()
  const items = Children.toArray(children)

  return (
    <m.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.08 } } }}
    >
      {items.map((child, index) => (
        <m.div
          key={index}
          variants={{
            hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 24 },
            show: {
              opacity: 1,
              y: 0,
              transition: {
                duration: reduce ? 0.2 : 0.7,
                ease: ease.editorial,
                delay: reduce ? 0 : Math.min(index, 5) * 0.08,
              },
            },
          }}
        >
          {child}
        </m.div>
      ))}
    </m.div>
  )
}

export function cardHoverClass(className?: string) {
  return cn(
    "transition-[transform,box-shadow,border-color] duration-200 ease-standard",
    "md:hover:-translate-y-0.5 md:hover:shadow-e2 md:hover:border-ink/20",
    className,
  )
}
