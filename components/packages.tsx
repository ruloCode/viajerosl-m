"use client"

import { useState } from "react"
import Image from "next/image"
import { Check } from "lucide-react"
import { packages, type TravelPackage } from "@/lib/data"
import { formatCop } from "@/lib/site"
import { SectionHeading } from "@/components/section-heading"
import { WhatsAppButton } from "@/components/whatsapp-button"
import BookingModal from "@/components/booking-modal"
import { cn } from "@/lib/utils"

export default function Packages() {
  const [selected, setSelected] = useState<TravelPackage | null>(null)

  return (
    <section id="paquetes" className="section-y bg-white">
      <div className="container-lm">
        <SectionHeading eyebrow="Varios días" title="Paquetes completos">
          Experiencias de varios días que combinan tours, alojamiento y las comodidades para una aventura en el
          Pacífico.
        </SectionHeading>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {packages.map((pkg) => {
            const featured = pkg.id === 2
            return (
              <article
                key={pkg.id}
                className={cn(
                  "flex flex-col overflow-hidden rounded-brand border bg-white shadow-e1 transition duration-200 ease-standard md:hover:-translate-y-0.5 md:hover:shadow-e2",
                  featured ? "border-ink" : "border-line",
                )}
              >
                <div className="relative aspect-[16/10] bg-ink">
                  <Image
                    src={pkg.image.src}
                    alt={pkg.image.alt}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-sand px-3 py-1 text-sm text-ink">{pkg.badge}</span>
                  <span className="absolute right-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-sm text-sun">
                    ★ {pkg.rating.toFixed(1)}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-heading text-2xl font-medium text-ink">{pkg.name}</h3>
                    <p className="shrink-0 text-sm text-ink-muted">{pkg.duration}</p>
                  </div>
                  <p className="mt-1 text-turquoise-ink">{pkg.subtitle}</p>
                  <p className="mt-4 font-heading text-4xl text-ink">{formatCop(pkg.price)}</p>
                  <p className="text-sm text-ink-muted">
                    Por persona · <span className="line-through">{formatCop(pkg.originalPrice)}</span>
                  </p>
                  <ul className="mt-4 space-y-2">
                    {pkg.includes.map((item) => (
                      <li key={item} className="flex gap-2 text-sm text-ink">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-turquoise-ink" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => setSelected(pkg)}
                      className="h-12 rounded-full bg-coral font-medium text-white hover:bg-coral-600"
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
              </article>
            )
          })}
        </div>
      </div>
      <BookingModal isOpen={Boolean(selected)} onClose={() => setSelected(null)} packageData={selected} />
    </section>
  )
}
