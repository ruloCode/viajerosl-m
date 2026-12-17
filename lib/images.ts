import type { StaticImageData } from "next/image"

import heroBahiaMalaga from "@/public/images/fal/hero-bahia-malaga.jpg"
import tourManglaresLancha from "@/public/images/fal/tour-manglares-lancha.jpg"
import tourManglaresKayak from "@/public/images/fal/tour-manglares-kayak.jpg"
import tourPlancton from "@/public/images/fal/tour-plancton-luminoso.jpg"
import tourCascada from "@/public/images/fal/tour-cascada-la-sierpe.jpg"
import tourAves from "@/public/images/fal/tour-aves-selva.jpg"
import tourBallenas from "@/public/images/fal/tour-ballenas.jpg"
import tourSurf from "@/public/images/fal/tour-surf-ladrilleros.jpg"
import tourRanas from "@/public/images/fal/tour-ranas-venenosas.jpg"
import tourCaminata from "@/public/images/fal/tour-caminata-acantilados.jpg"
import culturaArtesanias from "@/public/images/fal/cultura-artesanias-viche.jpg"
import destinoPlaya from "@/public/images/fal/destino-juanchaco-ladrilleros.jpg"
import destinoGorgona from "@/public/images/fal/destino-isla-gorgona.jpg"
import culturaMarimba from "@/public/images/fal/cultura-musica-marimba.jpg"
import culturaGastronomia from "@/public/images/fal/cultura-gastronomia.jpg"

export const images = {
  heroBahiaMalaga,
  tourManglaresLancha,
  tourManglaresKayak,
  tourPlancton,
  tourCascada,
  tourAves,
  tourBallenas,
  tourSurf,
  tourRanas,
  tourCaminata,
  culturaArtesanias,
  destinoPlaya,
  destinoGorgona,
  culturaMarimba,
  culturaGastronomia,
}

export type GalleryImage = {
  src: StaticImageData
  alt: string
  position?: string
}
