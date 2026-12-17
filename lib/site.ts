export const WHATSAPP = "573215801141"
export const PHONE_DISPLAY = "+57 321 580 1141"
export const PHONE_TEL = "+573215801141"
export const EMAIL = "viajeroslym@gmail.com"
export const SITE_URL = "https://viajerosl-m.vercel.app"
export const SITE_NAME = "Viajeros L&M"
export const ADDRESS_LINES = ["Calle 15 #8-45, Buenaventura", "Valle del Cauca, Colombia"]
export const ADDRESS_QUERY = "Calle 15 #8-45, Buenaventura, Valle del Cauca, Colombia"
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS_QUERY)}`

/** Los testimonios publicados hoy se conservan. Luisa debe confirmar que son reseñas reales. */
export const SHOW_TESTIMONIALS = true

export const YOUTUBE_ID = "AdJ8bIyYxnc"

const FROM_WEB = " Vengo de la web."

export function formatCop(value: number) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(value)
}

export function waLink(text: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`
}

export function generalMessage() {
  return "¡Hola Viajeros L&M! 👋 Vengo de la web y quiero información para viajar al Pacífico colombiano."
}

export function tourMessage(tour: { name: string; duration: string; price: number }) {
  return `¡Hola! Me interesa el tour "${tour.name}" (${tour.duration}, ${formatCop(tour.price)} por persona). ¿Qué fechas tienen disponibles?${FROM_WEB}`
}

export function packageMessage(pkg: { name: string; duration: string }) {
  return `¡Hola! Me interesa el paquete "${pkg.name}" (${pkg.duration}). ¿Me pueden dar más detalles?${FROM_WEB}`
}

export function destinationMessage(name: string) {
  return `¡Hola Viajeros L&M! 👋 Vengo de la web y quiero información sobre ${name}.`
}

export function infoMessage(topic: string) {
  return `¡Hola Viajeros L&M! 👋 Vengo de la web y quiero información sobre ${topic}.`
}

export type BookingDetails = {
  name: string
  duration: string
  start: string
  end: string
  adults: number
  children: number
  total: string
  guest: string
  phone: string
  notes?: string
}

export function bookingMessage(details: BookingDetails) {
  const kids =
    details.children > 0 ? `, ${details.children} niño${details.children === 1 ? "" : "s"}` : ""
  return [
    "¡Hola Viajeros L&M! Quiero reservar:",
    `• Paquete: ${details.name} (${details.duration})`,
    `• Fechas: ${details.start} – ${details.end}`,
    `• Viajeros: ${details.adults} adulto${details.adults === 1 ? "" : "s"}${kids}`,
    `• Total estimado: ${details.total}`,
    `• A nombre de: ${details.guest} · Tel: ${details.phone}`,
    `Solicitudes: ${details.notes?.trim() ? details.notes.trim() : "Ninguna"}`,
    "Vengo de la web.",
  ].join("\n")
}

export function todayInBogota() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Bogota" }).format(new Date())
}
