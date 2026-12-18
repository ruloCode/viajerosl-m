"use client"

import { m, useReducedMotion } from "framer-motion"
import { ctaGlow } from "@/lib/surfaces"
import { waLink, generalMessage, tourMessage, packageMessage, type BookingDetails, bookingMessage } from "@/lib/site"
import { cn } from "@/lib/utils"

export type WhatsAppContext =
  | { kind: "general" }
  | { kind: "tour"; name: string; duration: string; price: number }
  | { kind: "package"; name: string; duration: string }
  | { kind: "destination"; name: string }
  | { kind: "info"; topic: string }
  | { kind: "booking"; details: BookingDetails }

function messageFor(context: WhatsAppContext) {
  switch (context.kind) {
    case "general":
      return generalMessage()
    case "tour":
      return tourMessage(context)
    case "package":
      return packageMessage(context)
    case "destination":
      return `¡Hola Viajeros L&M! 👋 Vengo de la web y quiero información sobre ${context.name}.`
    case "info":
      return `¡Hola Viajeros L&M! 👋 Vengo de la web y quiero información sobre ${context.topic}.`
    case "booking":
      return bookingMessage(context.details)
  }
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.4a10.1 10.1 0 0 0 4.65 1.12h.01c5.46 0 9.89-4.4 9.89-9.84C21.94 6.4 17.5 2 12.04 2zm5.76 13.95c-.24.68-1.4 1.3-1.94 1.38-.5.07-1.12.1-1.81-.11-.42-.13-.95-.3-1.64-.59-2.88-1.24-4.76-4.14-4.9-4.33-.14-.2-1.16-1.54-1.16-2.94s.73-2.08 1-2.37c.24-.28.64-.41 1.02-.41.12 0 .23 0 .33.01.3.01.44.03.64.49.24.56.82 1.95.89 2.09.07.14.12.31.02.49-.1.19-.15.3-.29.46-.14.17-.3.37-.43.5-.14.13-.29.28-.12.54.16.26.73 1.2 1.57 1.94 1.08.96 1.99 1.26 2.27 1.4.28.14.44.12.6-.07.17-.19.7-.81.89-1.09.19-.28.37-.23.63-.14.26.1 1.64.77 1.92.91.28.14.47.21.54.33.07.12.07.68-.17 1.36z" />
    </svg>
  )
}

const variants = {
  primary: cn(
    "bg-coral text-white hover:bg-coral-600",
    ctaGlow,
  ),
  ghost: "border border-white/30 text-white hover:bg-white/10",
  quiet:
    "border border-[#17262C]/10 bg-white text-ink shadow-[0_1px_2px_rgba(23,38,44,0.04)] hover:-translate-y-0.5 hover:border-[#17262C]/20",
}

export function WhatsAppButton({
  context,
  variant = "primary",
  children,
  className,
}: {
  context: WhatsAppContext
  variant?: keyof typeof variants
  children?: React.ReactNode
  className?: string
}) {
  const reduce = useReducedMotion()
  const href = waLink(messageFor(context))

  return (
    <m.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-event="whatsapp_click"
      data-context={context.kind}
      whileTap={reduce ? undefined : { scale: 0.98 }}
      className={cn(
        "inline-flex h-12 items-center justify-center gap-2 rounded-full px-5 text-base font-medium transition duration-200 ease-standard focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise-ink",
        variants[variant],
        className,
      )}
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0" />
      {children ?? "Reservar por WhatsApp"}
    </m.a>
  )
}
