"use client"

import { LazyMotion, domMax } from "framer-motion"
import { IntroLoader } from "@/components/intro-loader"
import { MobileCtaBar } from "@/components/mobile-cta-bar"
import { ScrollProgress } from "@/components/scroll-progress"
import { Toaster } from "@/components/ui/sonner"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domMax}>
      {children}
      <ScrollProgress />
      <IntroLoader />
      <MobileCtaBar />
      <Toaster />
    </LazyMotion>
  )
}
