"use client"

import { useRef } from "react"
import Image from "next/image"
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion"
import type { GalleryImage } from "@/lib/images"
import { ease, imageReveal, viewport } from "@/lib/motion"
import { photoZoom } from "@/lib/surfaces"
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
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"])

  return (
    <m.div
      ref={ref}
      className={cn("group relative overflow-hidden bg-ink", className)}
      initial={reveal && !reduce ? "hidden" : false}
      whileInView={reveal ? "show" : undefined}
      viewport={viewport}
      variants={reduce ? { hidden: { opacity: 0 }, show: { opacity: 1 } } : imageReveal}
      transition={{ duration: reduce ? 0.2 : 1, ease: ease.luxury }}
    >
      <m.div className="absolute -inset-[12%]" style={reduce ? undefined : { y }}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          placeholder="blur"
          sizes={sizes}
          priority={priority}
          className={photoZoom}
          style={{ objectPosition: image.position ?? "center" }}
        />
      </m.div>
    </m.div>
  )
}
