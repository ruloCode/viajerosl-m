"use client"

import { useState } from "react"
import Image from "next/image"
import { postCategories, posts } from "@/lib/data"
import { infoMessage, waLink } from "@/lib/site"
import { ParallaxImage } from "@/components/motion/parallax-image"
import { SectionHeading } from "@/components/section-heading"
import { cn } from "@/lib/utils"

export default function Blog() {
  const [category, setCategory] = useState("Todos")
  const visible = category === "Todos" ? posts : posts.filter((post) => post.category === category)
  const featured = visible.find((post) => post.featured) ?? visible[0]
  const rest = visible.filter((post) => post.id !== featured?.id)

  return (
    <section id="blog" className="section-y bg-white">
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
                  "h-11 shrink-0 rounded-full px-4 text-sm",
                  active ? "bg-ink text-sand" : "border border-line bg-white text-ink",
                )}
              >
                {item}
              </button>
            )
          })}
        </div>

        {featured ? (
          <article className="mt-8 grid items-center gap-6 lg:grid-cols-2">
            <ParallaxImage image={featured.image} reveal sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[16/10] rounded-brand" />
            <div>
              <p className="text-sm text-turquoise-ink">{featured.category}</p>
              <h3 className="type-h3 mt-2 font-heading font-medium text-ink">{featured.title}</h3>
              <p className="mt-3 text-ink-muted">{featured.excerpt}</p>
              <p className="mt-4 text-sm text-ink-muted">
                {featured.date} · {featured.readTime} · Próximamente
              </p>
            </div>
          </article>
        ) : (
          <p className="mt-8 text-ink-muted">No hay artículos en esta categoría.</p>
        )}

        <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto no-scrollbar md:grid md:grid-cols-3 md:overflow-visible">
          {rest.map((post) => (
            <article key={post.id} className="w-[85%] shrink-0 snap-start overflow-hidden rounded-brand border border-line bg-white md:w-auto">
              <div className="relative aspect-[16/10] bg-ink">
                <Image
                  src={post.image.src}
                  alt={post.image.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 768px) 33vw, 85vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <p className="text-sm text-turquoise-ink">{post.category}</p>
                <h3 className="mt-2 font-heading text-2xl font-medium leading-tight text-ink">{post.title}</h3>
                <p className="mt-2 line-clamp-3 text-sm text-ink-muted">{post.excerpt}</p>
                <p className="mt-3 text-sm text-ink-muted">
                  {post.date} · {post.readTime} · Próximamente
                </p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-ink-muted">
          ¿Quieres novedades del Pacífico?{" "}
          <a className="text-turquoise-ink underline-offset-4 hover:underline" href={waLink(infoMessage("novedades y próximas salidas"))} target="_blank" rel="noopener noreferrer">
            Escríbenos por WhatsApp
          </a>
          .
        </p>
      </div>
    </section>
  )
}
