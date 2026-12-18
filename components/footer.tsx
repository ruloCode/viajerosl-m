import Image from "next/image"
import { Mail, MapPin, Phone } from "lucide-react"
import {
  ADDRESS_LINES,
  EMAIL,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  generalMessage,
  infoMessage,
  waLink,
} from "@/lib/site"

const destinations = [
  { name: "Juanchaco", href: "#destinos" },
  { name: "Bahía Málaga", href: "#destinos" },
  { name: "Ladrilleros", href: "#destinos" },
  { name: "Isla Gorgona", href: "#destinos" },
  { name: "Nuquí", href: waLink(infoMessage("Nuquí")) },
  { name: "El Valle", href: waLink(infoMessage("El Valle")) },
]

const services = [
  { name: "Paquetes turísticos", href: "#paquetes" },
  { name: "Tours personalizados", href: "#tours" },
  { name: "Turismo comunitario", href: "#cultura" },
  { name: "Ecoturismo", href: "#tours" },
  { name: "Avistamiento de ballenas", href: "#tours" },
  { name: "Buceo y snorkel", href: "#paquetes" },
]

const company = [
  { name: "Testimonios", href: "#testimonios" },
  { name: "Blog", href: "#blog" },
  { name: "Cómo reservar", href: "#como-reservar" },
]

export default function Footer() {
  return (
    <footer id="contacto" className="bg-ink text-white">
      <div className="container-lm grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <a href="#inicio" className="inline-flex rounded-full bg-sand px-3 py-1.5">
            <Image src="/images/logo-lm.png" alt="Viajeros L&M" width={954} height={412} className="h-12 w-auto" />
          </a>
          <p className="mt-5 max-w-[46ch] text-white/75">
            Somos especialistas en turismo del Pacífico colombiano. Creamos experiencias únicas que conectan a nuestros
            viajeros con la naturaleza, la cultura y las tradiciones de esta región mágica.
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            <li>
              <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center gap-2 py-1 hover:text-turquoise">
                <Phone className="h-4 w-4 text-turquoise" aria-hidden />
                {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 py-1 hover:text-turquoise">
                <Mail className="h-4 w-4 text-turquoise" aria-hidden />
                {EMAIL}
              </a>
            </li>
            <li>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-2 py-1 hover:text-turquoise">
                <MapPin className="mt-0.5 h-4 w-4 text-turquoise" aria-hidden />
                <span>
                  {ADDRESS_LINES[0]}
                  <br />
                  {ADDRESS_LINES[1]}
                </span>
              </a>
            </li>
          </ul>
          <a
            href={waLink(generalMessage())}
            target="_blank"
            rel="noopener noreferrer"
            data-event="whatsapp_click"
            data-context="general"
            className="mt-6 inline-flex h-11 items-center rounded-full bg-coral px-5 text-sm font-medium text-white shadow-[0_8px_20px_-6px_rgba(200,67,26,0.5)] transition duration-300 hover:-translate-y-0.5 hover:bg-coral-600 hover:shadow-[0_12px_26px_-6px_rgba(200,67,26,0.65)]"
          >
            Recibe novedades por WhatsApp
          </a>
        </div>

        <nav className="lg:col-span-2" aria-label="Destinos">
          <h2 className="text-sm font-medium text-sun">Destinos</h2>
          <ul className="mt-4 space-y-1">
            {destinations.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  className="inline-flex min-h-11 items-center py-2 text-sm text-white/75 hover:text-white"
                  {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="lg:col-span-3" aria-label="Servicios">
          <h2 className="text-sm font-medium text-sun">Servicios</h2>
          <ul className="mt-4 space-y-1">
            {services.map((item) => (
              <li key={item.name}>
                <a href={item.href} className="inline-flex min-h-11 items-center py-2 text-sm text-white/75 hover:text-white">
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="lg:col-span-2" aria-label="Empresa">
          <h2 className="text-sm font-medium text-sun">Empresa</h2>
          <ul className="mt-4 space-y-1">
            {company.map((item) => (
              <li key={item.name}>
                <a href={item.href} className="inline-flex min-h-11 items-center py-2 text-sm text-white/75 hover:text-white">
                  {item.name}
                </a>
              </li>
            ))}
            <li>
              <a href={waLink(infoMessage("la política de cancelación"))} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center py-2 text-sm text-white/75 hover:text-white">
                Política de cancelación
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="container-lm grid gap-6 py-8 text-sm text-white/60 md:grid-cols-3">
          <p>Registro Nacional de Turismo · Certificación en Turismo Sostenible</p>
          <p>Mejor Agencia de Ecoturismo 2023 · Premio Excelencia TripAdvisor</p>
          <p>Parques Nacionales · Comunidades locales · ANATO</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-lm flex flex-col gap-2 py-6 text-sm text-white/60">
          <div className="flex flex-col gap-2 md:flex-row md:justify-between">
            <p>© {new Date().getFullYear()} Viajeros L&amp;M. Todos los derechos reservados.</p>
            <p>Pacífico colombiano, Valle del Cauca</p>
          </div>
          <p className="text-[13px] leading-relaxed text-white/75">
            Video del hero:{" "}
            <a
              href="https://commons.wikimedia.org/wiki/File:032_Humpback_whale_lobtailing_in_slow_motion_Video_by_Giles_Laurent.webm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 underline decoration-white/70 underline-offset-[3px] transition-colors duration-200 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Giles Laurent
            </a>{" "}
            (CC BY-SA 4.0)
          </p>
        </div>
      </div>
    </footer>
  )
}
