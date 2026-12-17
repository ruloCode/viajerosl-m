import Image from "next/image"
import { nightImage } from "@/lib/data"
import { EMAIL, PHONE_DISPLAY } from "@/lib/site"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-white md:py-32">
      <div className="absolute inset-0">
        <Image src={nightImage.src} alt={nightImage.alt} fill placeholder="blur" sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-ink/55" />
      </div>
      <div className="container-lm relative">
        <h2 className="type-h2 max-w-[14ch] font-heading font-normal">¿Listo para el Pacífico?</h2>
        <p className="mt-4 max-w-[46ch] text-lg text-white/85">
          Creamos experiencias a tu medida: grupos familiares, celebraciones y viajes que combinan selva, mar y cultura.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <WhatsAppButton context={{ kind: "general" }} className="w-full sm:w-auto" />
          <a href={`mailto:${EMAIL}`} className="inline-flex h-12 items-center text-white underline-offset-4 hover:underline">
            Escríbenos: {EMAIL}
          </a>
        </div>
        <p className="mt-4 text-sm text-white/70">{PHONE_DISPLAY}</p>
      </div>
    </section>
  )
}
