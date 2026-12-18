"use client"

import { m, useReducedMotion } from "framer-motion"
import { cardHidden, cardShown, cardTransition, cardViewport, ease, viewport } from "@/lib/motion"
import { SectionHeading } from "@/components/section-heading"

const steps = [
  {
    number: "01",
    title: "Elige tu tour o paquete",
    text: "Revisa las salidas de Bahía Málaga o un paquete de varios días. Si no encaja, te armamos uno a la medida.",
  },
  {
    number: "02",
    title: "Escríbenos por WhatsApp",
    text: "Cuéntanos fechas y número de personas. El mensaje sale listo desde el botón de reserva.",
  },
  {
    number: "03",
    title: "Confirmamos y coordinamos el pago",
    text: "Un asesor te contacta para confirmar disponibilidad y terminar los detalles del viaje.",
  },
]

export default function Steps() {
  const reduce = useReducedMotion()

  return (
    <section id="como-reservar" className="section-y bg-white">
      <div className="container-lm">
        <SectionHeading eyebrow="Así de simple" title="Cómo reservar">
          Tres pasos para salir al Pacífico con Viajeros L&amp;M.
        </SectionHeading>
        <div className="relative mt-12 grid gap-10 md:grid-cols-3">
          <div aria-hidden className="absolute bottom-3 left-0 top-[1.5rem] w-px bg-turquoise md:hidden" />
          <m.div
            aria-hidden
            className="absolute inset-x-0 top-[calc(1.5rem-1px)] hidden h-0.5 origin-left bg-turquoise md:block"
            initial={{ scaleX: reduce ? 1 : 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={viewport}
            transition={{ duration: reduce ? 0.2 : 1, ease: ease.luxury }}
          />
          {steps.map((step, index) => (
            <m.article
              key={step.number}
              className="relative pl-6 md:pl-0"
              initial={reduce ? { opacity: 0 } : cardHidden}
              whileInView={cardShown}
              viewport={cardViewport}
              transition={cardTransition(reduce, index, 3)}
            >
              <p className="relative z-10 -ml-3 w-fit bg-white px-3 font-heading text-5xl font-normal leading-none text-turquoise-ink">
                {step.number}
              </p>
              <h3 className="type-h3 mt-4 font-heading font-medium text-ink">{step.title}</h3>
              <p className="mt-3 max-w-[36ch] text-ink-muted">{step.text}</p>
            </m.article>
          ))}
        </div>
      </div>
    </section>
  )
}
