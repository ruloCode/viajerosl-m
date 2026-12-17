"use client"

import { Toaster as Sonner } from "sonner"

type ToasterProps = React.ComponentProps<typeof Sonner>

export function Toaster({ ...props }: ToasterProps) {
  return (
    <Sonner
      theme="light"
      position="top-center"
      toastOptions={{
        classNames: {
          toast: "bg-white text-ink border border-line shadow-e2",
          description: "text-ink-muted",
        },
      }}
      {...props}
    />
  )
}
