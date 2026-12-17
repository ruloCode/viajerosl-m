"use client"

import { useRef } from "react"
import Image from "next/image"
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion"
import type { GalleryImage } from "@/lib/images"
import { ease, imageReveal, viewport } from "@/lib/motion"
import { cn } from "@/lib/utils"

export function ParallaxImage({
  image,
  className,
  sizes,
  reveal = false,
  priority = false,
}: {
  image: GalleryImage
  className?: string
  sizes: string
  reveal?: boolean
  priority?: boolean
}) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"])

  return (
    <m.div
      ref={ref}
      className={cn("relative overflow-hidden bg-ink", className)}
      initial={reveal && !reduce ? "hidden" : false}
      whileInView={reveal ? "show" : undefined}
      viewport={viewport}
      variants={reduce ? { hidden: { opacity: 0 }, show: { opacity: 1 } } : imageReveal}
      transition={{ duration: reduce ? 0.2 : 1, ease: ease.editorial }}
    >
      <m.div className="absolute -inset-[8%]" style={reduce ? undefined : { y }}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          placeholder="blur"
          sizes={sizes}
          priority={priority}
          className="object-cover"
          style={{ objectPosition: image.position ?? "center" }}
        />
      </m.div>
    </m.div>
  )
}
