"use client"

import { useState } from "react"
import Image from "next/image"
import { Check } from "lucide-react"
import { packages, type TravelPackage } from "@/lib/data"
import { formatCop } from "@/lib/site"
import { badgeGlass, cardHover, cardSurface, ctaGlow, photoScrim, photoZoom } from "@/lib/surfaces"
import { CardReveal } from "@/components/motion/stagger"
import { SectionHeading } from "@/components/section-heading"
import { WhatsAppButton } from "@/components/whatsapp-button"
import BookingModal from "@/components/booking-modal"
import { cn } from "@/lib/utils"

export default function Packages() {
  const [selected, setSelected] = useState<TravelPackage | null>(null)

  return (
    <section id="paquetes" className="section-y bg-sand">
      <div className="container-lm">
        <SectionHeading eyebrow="Varios días" title="Paquetes completos">
          Experiencias de varios días que combinan tours, alojamiento y las comodidades para una aventura en el
          Pacífico.
        </SectionHeading>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-7 md:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg, index) => (
            <CardReveal key={pkg.id} index={index} columns={3}>
              <article className={cn("group flex h-full flex-col overflow-hidden rounded-brand", cardSurface, cardHover)}>
                <div className="relative aspect-[16/10] overflow-hidden bg-ink">
                  <Image
                    src={pkg.image.src}
                    alt={pkg.image.alt}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className={photoZoom}
                    style={{ objectPosition: pkg.image.position ?? "center" }}
                  />
                  <div className={photoScrim} />
                  <span className={cn(badgeGlass, "absolute left-3 top-3")}>{pkg.badge}</span>
                  <span className={cn(badgeGlass, "absolute right-3 top-3")}>★ {pkg.rating.toFixed(1)}</span>
                </div>
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-turquoise-ink">{pkg.subtitle}</p>
                  <div className="mt-2 flex items-baseline justify-between gap-3">
                    <h3 className="font-heading text-2xl font-medium leading-tight text-ink">{pkg.name}</h3>
                    <p className="shrink-0 text-sm tabular-nums text-ink-muted">{pkg.duration}</p>
                  </div>
                  <p className="mt-4 font-heading text-4xl tabular-nums text-ink">{formatCop(pkg.price)}</p>
                  <p className="text-sm text-ink-muted">
                    Por persona · <span className="tabular-nums line-through">{formatCop(pkg.originalPrice)}</span>
                  </p>
                  <ul className="mt-4 space-y-2">
                    {pkg.includes.map((item) => (
                      <li key={item} className="flex gap-2 text-sm text-ink">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-turquoise-ink" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-5">
                    <div className="flex flex-col gap-2 border-t border-[#17262C]/10 pt-5">
                      <button
                        type="button"
                        onClick={() => setSelected(pkg)}
                        className={cn(
                          "h-12 rounded-full bg-coral font-medium text-white transition duration-300 hover:bg-coral-600",
                          ctaGlow,
                        )}
                      >
                        Reservar este paquete
                      </button>
                      <WhatsAppButton
                        variant="quiet"
                        context={{ kind: "package", name: pkg.name, duration: pkg.duration }}
                        className="w-full"
                      >
                        Preguntar por WhatsApp
                      </WhatsAppButton>
                    </div>
                  </div>
                </div>
              </article>
            </CardReveal>
          ))}
        </div>
      </div>
      <BookingModal isOpen={Boolean(selected)} onClose={() => setSelected(null)} packageData={selected} />
    </section>
  )
}
