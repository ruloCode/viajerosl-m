"use client"

import { useEffect, useMemo, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { AnimatePresence, m, useReducedMotion } from "framer-motion"
import { format, parseISO } from "date-fns"
import { z } from "zod"
import { toast } from "sonner"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Drawer, DrawerContent, DrawerTitle } from "@/components/ui/drawer"
import type { TravelPackage } from "@/lib/data"
import { bookingMessage, formatCop, todayInBogota, waLink } from "@/lib/site"
import { ease } from "@/lib/motion"

const schema = z
  .object({
    startDate: z.string().min(1, "Elige la fecha de inicio"),
    endDate: z.string().min(1, "Elige la fecha de fin"),
    adults: z.number().int().min(1).max(8),
    children: z.number().int().min(0).max(6),
    name: z.string().trim().min(2, "Escribe tu nombre"),
    phone: z.string().trim().refine((value) => {
      const digits = value.replace(/\D/g, "")
      return digits.length >= 7 && digits.length <= 15
    }, "Escribe un teléfono válido"),
    email: z.union([z.string().trim().email("Correo inválido"), z.literal("")]),
    notes: z.string().optional(),
  })
  .refine((data) => data.endDate >= data.startDate, {
    message: "La fecha de fin debe ser igual o posterior al inicio",
    path: ["endDate"],
  })
  .refine((data) => data.startDate >= todayInBogota(), {
    message: "La fecha no puede estar en el pasado",
    path: ["startDate"],
  })

type FormValues = z.infer<typeof schema>

function useIsDesktop() {
  const [desktop, setDesktop] = useState(false)
  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)")
    const update = () => setDesktop(media.matches)
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])
  return desktop
}

function Stepper({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  onChange: (value: number) => void
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-base text-ink">{label}</span>
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-line text-xl text-ink disabled:opacity-40"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label={`Menos ${label}`}
        >
          –
        </button>
        <span className="w-6 text-center text-lg tabular-nums">{value}</span>
        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-line text-xl text-ink disabled:opacity-40"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`Más ${label}`}
        >
          +
        </button>
      </div>
    </div>
  )
}

export default function BookingModal({
  isOpen,
  onClose,
  packageData,
}: {
  isOpen: boolean
  onClose: () => void
  packageData: TravelPackage | null
}) {
  const reduce = useReducedMotion()
  const desktop = useIsDesktop()
  const [step, setStep] = useState<1 | 2>(1)
  const today = todayInBogota()

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { startDate: "", endDate: "", adults: 2, children: 0, name: "", phone: "", email: "", notes: "" },
    mode: "onSubmit",
  })

  useEffect(() => {
    if (!isOpen) return
    setStep(1)
    form.reset({ startDate: "", endDate: "", adults: 2, children: 0, name: "", phone: "", email: "", notes: "" })
  }, [isOpen, packageData?.id, form])

  const adults = form.watch("adults")
  const children = form.watch("children")
  const startDate = form.watch("startDate")
  const total = useMemo(() => {
    if (!packageData) return 0
    return packageData.price * adults + packageData.price * 0.7 * children
  }, [packageData, adults, children])

  if (!packageData) return null

  async function goNext() {
    const valid = await form.trigger(["startDate", "endDate", "adults", "children"])
    if (valid) setStep(2)
  }

  function onSubmit(values: FormValues) {
    const url = waLink(
      bookingMessage({
        name: packageData!.name,
        duration: packageData!.duration,
        start: format(parseISO(values.startDate), "dd/MM/yyyy"),
        end: format(parseISO(values.endDate), "dd/MM/yyyy"),
        adults: values.adults,
        children: values.children,
        total: formatCop(packageData!.price * values.adults + packageData!.price * 0.7 * values.children),
        guest: values.name,
        phone: values.phone,
        notes: values.notes,
      }),
    )
    const opened = window.open(url, "_blank", "noopener,noreferrer")
    if (!opened) window.location.href = url
    toast.success("Abrimos WhatsApp con tu reserva lista para enviar")
    onClose()
  }

  const body = (
    <form onSubmit={form.handleSubmit(onSubmit)} className="flex min-h-0 flex-1 flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-4 pt-2 md:px-0">
        <p className="text-sm text-turquoise-ink">{packageData.subtitle}</p>
        <p className="mt-1 text-sm text-ink-muted">{packageData.duration}</p>
        <div className="mt-4 flex items-center gap-3 text-sm">
          <span className={step === 1 ? "font-medium text-ink" : "text-ink-muted"}>1. Fechas</span>
          <span className="h-px w-8 bg-line" />
          <span className={step === 2 ? "font-medium text-ink" : "text-ink-muted"}>2. Contacto</span>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 ? (
            <m.div
              key="step-1"
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, x: -24 }}
              transition={{ duration: 0.3, ease: ease.editorial }}
              className="mt-6 space-y-5"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm text-ink">
                  Fecha de inicio
                  <input
                    type="date"
                    lang="es-CO"
                    min={today}
                    className="mt-1 h-12 w-full rounded-brand border border-line bg-white px-3 text-base text-ink"
                    {...form.register("startDate")}
                  />
                  {form.formState.errors.startDate ? (
                    <span className="mt-1 block text-sm text-coral">{form.formState.errors.startDate.message}</span>
                  ) : null}
                </label>
                <label className="block text-sm text-ink">
                  Fecha de fin
                  <input
                    type="date"
                    lang="es-CO"
                    min={startDate || today}
                    className="mt-1 h-12 w-full rounded-brand border border-line bg-white px-3 text-base text-ink"
                    {...form.register("endDate")}
                  />
                  {form.formState.errors.endDate ? (
                    <span className="mt-1 block text-sm text-coral">{form.formState.errors.endDate.message}</span>
                  ) : null}
                </label>
              </div>
              <Stepper label="Adultos" value={adults} min={1} max={8} onChange={(value) => form.setValue("adults", value)} />
              <Stepper
                label="Niños (2-12 años)"
                value={children}
                min={0}
                max={6}
                onChange={(value) => form.setValue("children", value)}
              />
              <div className="rounded-brand border border-line bg-sand p-4">
                <p className="text-sm text-ink-muted">Total estimado</p>
                <p className="font-heading text-3xl text-ink">{formatCop(total)}</p>
                <p className="mt-1 text-sm text-ink-muted">
                  {adults} adulto{adults === 1 ? "" : "s"}
                  {children > 0 ? ` · ${children} niño${children === 1 ? "" : "s"} al 70%` : ""} · por persona base {formatCop(packageData.price)}
                </p>
              </div>
            </m.div>
          ) : (
            <m.div
              key="step-2"
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, x: -24 }}
              transition={{ duration: 0.3, ease: ease.editorial }}
              className="mt-6 space-y-4"
            >
              <label className="block text-sm text-ink">
                Nombre
                <input
                  autoComplete="name"
                  className="mt-1 h-12 w-full rounded-brand border border-line bg-white px-3 text-base"
                  {...form.register("name")}
                />
                {form.formState.errors.name ? (
                  <span className="mt-1 block text-sm text-coral">{form.formState.errors.name.message}</span>
                ) : null}
              </label>
              <label className="block text-sm text-ink">
                Teléfono
                <input
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+57 300 000 0000"
                  className="mt-1 h-12 w-full rounded-brand border border-line bg-white px-3 text-base"
                  {...form.register("phone")}
                />
                {form.formState.errors.phone ? (
                  <span className="mt-1 block text-sm text-coral">{form.formState.errors.phone.message}</span>
                ) : null}
              </label>
              <label className="block text-sm text-ink">
                Correo (opcional)
                <input
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  className="mt-1 h-12 w-full rounded-brand border border-line bg-white px-3 text-base"
                  {...form.register("email")}
                />
                {form.formState.errors.email ? (
                  <span className="mt-1 block text-sm text-coral">{form.formState.errors.email.message}</span>
                ) : null}
              </label>
              <label className="block text-sm text-ink">
                Solicitudes especiales
                <textarea
                  rows={3}
                  className="mt-1 w-full rounded-brand border border-line bg-white px-3 py-3 text-base"
                  placeholder="Alergias, celebraciones u otras notas"
                  {...form.register("notes")}
                />
              </label>
              <p className="text-sm leading-relaxed text-ink-muted">
                El documento y el contacto de emergencia se piden al confirmar. Un asesor te contacta para coordinar el
                pago. Cancelación sin costo hasta 48 horas antes. Precios con IVA incluido, según la información actual
                del sitio.
              </p>
            </m.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex gap-3 border-t border-line px-5 py-4 md:px-0" style={{ paddingBottom: "max(16px, env(safe-area-inset-bottom))" }}>
        <button
          type="button"
          onClick={() => (step === 1 ? onClose() : setStep(1))}
          className="h-12 flex-1 rounded-full border border-line text-base text-ink"
        >
          {step === 1 ? "Cancelar" : "Anterior"}
        </button>
        {step === 1 ? (
          <button type="button" onClick={goNext} className="h-12 flex-1 rounded-full bg-coral text-base font-medium text-white hover:bg-coral-600">
            Siguiente
          </button>
        ) : (
          <button type="submit" className="h-12 flex-1 rounded-full bg-coral text-base font-medium text-white hover:bg-coral-600">
            Enviar por WhatsApp
          </button>
        )}
      </div>
    </form>
  )

  if (!desktop) {
    return (
      <Drawer open={isOpen} onOpenChange={(open) => !open && onClose()} shouldScaleBackground={false}>
        <DrawerContent className="h-[92svh] rounded-t-3xl border-line bg-white">
          <DrawerTitle className="px-5 pt-2 font-heading text-2xl font-normal text-ink">
            Reservar: {packageData.name}
          </DrawerTitle>
          {body}
        </DrawerContent>
      </Drawer>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] max-w-xl overflow-hidden border-line bg-white p-6">
        <DialogHeader>
          <DialogTitle className="pr-10 font-heading text-2xl font-normal text-ink">
            Reservar: {packageData.name}
          </DialogTitle>
        </DialogHeader>
        {body}
      </DialogContent>
    </Dialog>
  )
}
