import { Reveal } from "@/components/motion/reveal"
import { cn } from "@/lib/utils"

export function SectionHeading({
  eyebrow,
  title,
  children,
  light = false,
  align = "left",
  className,
}: {
  eyebrow?: string
  title: string
  children?: React.ReactNode
  light?: boolean
  align?: "left" | "center"
  className?: string
}) {
  return (
    <Reveal className={cn(align === "center" && "text-center", className)}>
      {eyebrow ? (
        <p className={cn("mb-3 text-sm font-medium", light ? "text-sun" : "text-turquoise-ink")}>{eyebrow}</p>
      ) : null}
      <h2 className={cn("type-h2 font-heading font-normal", light ? "text-white" : "text-ink")}>{title}</h2>
      {children ? (
        <p
          className={cn(
            "mt-4 max-w-[60ch] text-lg leading-relaxed",
            light ? "text-white/80" : "text-ink-muted",
            align === "center" && "mx-auto",
          )}
        >
          {children}
        </p>
      ) : null}
    </Reveal>
  )
}
