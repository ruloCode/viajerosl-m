import type { Metadata, Viewport } from "next"
import { Spectral, Schibsted_Grotesk } from "next/font/google"
import Script from "next/script"
import "./globals.css"
import { Providers } from "@/components/providers"
import { EMAIL, PHONE_DISPLAY, SITE_NAME, SITE_URL } from "@/lib/site"

const heading = Spectral({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-heading",
  display: "swap",
})

const sans = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
})

const title = "Viajeros L&M · Tours en Bahía Málaga y el Pacífico colombiano"
const description =
  "Agencia de viajes en el Pacífico colombiano: avistamiento de ballenas, manglares, cascadas y cultura en Bahía Málaga, Juanchaco y Ladrilleros. Reserva por WhatsApp."

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: "%s · Viajeros L&M",
  },
  description,
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: "/",
    siteName: SITE_NAME,
    title,
    description,
    images: [
      {
        url: "https://viajerosl-m.vercel.app/images/og-viajeros-lm-ballenas.jpg",
        secureUrl: "https://viajerosl-m.vercel.app/images/og-viajeros-lm-ballenas.jpg",
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "Ballena jorobada saltando en Bahía Málaga — Viajeros L&M",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://viajerosl-m.vercel.app/images/og-viajeros-lm-ballenas.jpg"],
  },
}

export const viewport: Viewport = {
  themeColor: "#17262C",
  width: "device-width",
  initialScale: 1,
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: SITE_NAME,
  url: SITE_URL,
  image: `${SITE_URL}/images/og-viajeros-lm-ballenas.jpg`,
  telephone: PHONE_DISPLAY,
  email: EMAIL,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Calle 15 #8-45",
    addressLocality: "Buenaventura",
    addressRegion: "Valle del Cauca",
    addressCountry: "CO",
  },
  areaServed: [
    { "@type": "Place", name: "Bahía Málaga" },
    { "@type": "Place", name: "Juanchaco" },
    { "@type": "Place", name: "Ladrilleros" },
    { "@type": "AdministrativeArea", name: "Valle del Cauca" },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-CO" className={`${heading.variable} ${sans.variable}`} suppressHydrationWarning>
      <body className="bg-sand pb-24 font-sans text-ink antialiased md:pb-0">
        <Script id="intro-flag" strategy="beforeInteractive">
          {`document.documentElement.dataset.intro="on"`}
        </Script>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-sand focus:px-4 focus:py-3 focus:text-ink"
        >
          Saltar al contenido
        </a>
        <Providers>{children}</Providers>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <noscript>
          <style>{`.intro-loader{display:none!important}`}</style>
        </noscript>
      </body>
    </html>
  )
}
