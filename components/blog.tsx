"use client"

import { useState } from "react"
import Image from "next/image"
import { AnimatePresence, m, useReducedMotion } from "framer-motion"
import { postCategories, posts } from "@/lib/data"
import { infoMessage, waLink } from "@/lib/site"
import { cardViewport, ease } from "@/lib/motion"
import { badgeGlass, cardHover, cardSurface, photoScrim, photoZoom } from "@/lib/surfaces"
import { ParallaxImage } from "@/components/motion/parallax-image"
import { SectionHeading } from "@/components/section-heading"
import { cn } from "@/lib/utils"

export default function Blog() {
  const reduce = useReducedMotion()
  const [category, setCategory] = useState("Todos")
  const visible = category === "Todos" ? posts : posts.filter((post) => post.category === category)
  const featured = visible.find((post) => post.featured) ?? visible[0]
  const rest = visible.filter((post) => post.id !== featured?.id)

  return (
    <section id="blog" className="section-y bg-sand">
      <div className="container-lm">
        <SectionHeading eyebrow="Bitácora" title="El Pacífico, contado desde aquí">
          Historias, consejos y secretos del Pacífico colombiano. Los artículos completos se publican pronto.
        </SectionHeading>
        <div className="mt-8 flex gap-2 overflow-x-auto no-scrollbar" role="toolbar" aria-label="Filtrar artículos">
          {postCategories.map((item) => {
            const active = category === item
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(item)}
                className={cn(
                  "relative h-11 shrink-0 rounded-full px-4 text-sm font-medium transition-colors duration-300",
                  active ? "text-sand" : "border border-[#17262C]/10 bg-white/90 text-ink",
                )}
              >
                {active ? (
                  <m.span
                    layoutId="blog-filter"
                    className="absolute inset-0 rounded-full bg-[#17262C]"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  />
                ) : null}
                <span className="relative z-10">{item}</span>
              </button>
            )
          })}
        </div>

        {featured ? (
          <article className={cn("mt-8 grid items-stretch overflow-hidden rounded-brand lg:grid-cols-2", cardSurface)}>
            <div className="relative min-h-[260px]">
              <ParallaxImage
                image={featured.image}
                reveal
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="h-full min-h-[260px] lg:min-h-[420px]"
              />
              <span className={cn(badgeGlass, "absolute left-4 top-4 z-10")}>{featured.category}</span>
              <div className={cn(photoScrim, "z-10")} />
            </div>
            <div className="flex flex-col p-6 md:p-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-turquoise-ink">{featured.category}</p>
              <h3 className="type-h3 mt-3 font-heading font-medium text-ink">{featured.title}</h3>
              <p className="mt-4 text-ink-muted">{featured.excerpt}</p>
              <div className="mt-auto pt-5">
                <p className="border-t border-[#17262C]/10 pt-4 text-sm tabular-nums text-ink-muted">
                  {featured.date} · {featured.readTime} · Próximamente
                </p>
              </div>
            </div>
          </article>
        ) : (
          <p className="mt-8 text-ink-muted">No hay artículos en esta categoría.</p>
        )}

        <div className="mt-7 grid grid-cols-1 items-stretch gap-7 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {rest.map((post, index) => (
              <m.article
                key={post.id}
                layout
                className={cn("group flex h-full flex-col overflow-hidden rounded-brand", cardSurface, cardHover)}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 32, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.28, ease: ease.luxury } }}
                viewport={cardViewport}
                transition={{
                  duration: reduce ? 0.2 : 0.7,
                  ease: ease.luxury,
                  delay: reduce ? 0 : (index % 3) * 0.07,
                }}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-ink">
                  <Image
                    src={post.image.src}
                    alt={post.image.alt}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className={photoZoom}
                    style={{ objectPosition: post.image.position ?? "center" }}
                  />
                  <div className={photoScrim} />
                  <span className={cn(badgeGlass, "absolute left-3 top-3")}>{post.category}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-heading text-2xl font-medium leading-tight text-ink">{post.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-muted">{post.excerpt}</p>
                  <div className="mt-auto pt-5">
                    <p className="border-t border-[#17262C]/10 pt-4 text-sm tabular-nums text-ink-muted">
                      {post.date} · {post.readTime} · Próximamente
                    </p>
                  </div>
                </div>
              </m.article>
            ))}
          </AnimatePresence>
        </div>

        <p className="mt-8 text-ink-muted">
          ¿Quieres novedades del Pacífico?{" "}
          <a
            className="text-turquoise-ink underline-offset-4 hover:underline"
            href={waLink(infoMessage("novedades y próximas salidas"))}
            target="_blank"
            rel="noopener noreferrer"
          >
            Escríbenos por WhatsApp
          </a>
          .
        </p>
      </div>
    </section>
  )
}
