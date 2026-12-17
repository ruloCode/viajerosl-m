export const ease = {
  editorial: [0.165, 0.84, 0.44, 1] as [number, number, number, number],
  luxury: [0.22, 1, 0.36, 1] as [number, number, number, number],
  standard: [0.4, 0, 0.2, 1] as [number, number, number, number],
  inout: [0.65, 0, 0.35, 1] as [number, number, number, number],
}

export const dur = { micro: 0.15, fast: 0.2, base: 0.4, slow: 0.7 }

export const viewport = { once: true, amount: 0.2 } as const

export const cardViewport = { once: true, amount: 0.12 } as const

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: dur.slow, ease: ease.editorial } },
}

export const fadeOnly = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: dur.fast, ease: ease.standard } },
}

export const stagger = (s = 0.08, d = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: s, delayChildren: d } },
})

export const imageReveal = {
  hidden: { clipPath: "inset(12% 0 12% 0)", scale: 1.08 },
  show: {
    clipPath: "inset(0% 0 0% 0)",
    scale: 1,
    transition: { duration: 1, ease: ease.editorial },
  },
}
