import { images, type GalleryImage } from "@/lib/images"

export type Difficulty = "Fácil" | "Moderada" | "Principiante"

export type Tour = {
  id: number
  name: string
  price: number
  description: string
  duration: string
  difficulty: Difficulty
  category: string
  highlights: string[]
  image: GalleryImage
}

export type Destination = {
  name: string
  description: string
  image: GalleryImage
  duration: string
  rating: number
  highlights: string[]
  /** Video corto de fondo. Se reproduce solo cuando la card está activa. */
  videoSrc?: string
  videoPoster?: string
}

export type CulturalAspect = {
  title: string
  description: string
  image: GalleryImage
}

export type TravelPackage = {
  id: number
  name: string
  subtitle: string
  duration: string
  price: number
  originalPrice: number
  rating: number
  reviews: number
  image: GalleryImage
  badge: string
  includes: string[]
  highlights: string[]
}

export type Post = {
  id: number
  title: string
  excerpt: string
  image: GalleryImage
  category: string
  date: string
  readTime: string
  views: number
  featured: boolean
}

export type Testimonial = {
  name: string
  location: string
  rating: number
  text: string
  trip: string
}

export const tourCategories = [
  "Todos",
  "Ecoturismo",
  "Aventura",
  "Fauna",
  "Deportes",
  "Cultural",
  "Nocturno",
  "Completo",
] as const

export const tours: Tour[] = [
  {
    id: 1,
    name: "Tour Manglares en Lancha a Remo",
    price: 50000,
    description:
      "Explora los manglares de Bahía Málaga en una experiencia tranquila y ecológica. Observa la biodiversidad única de este ecosistema.",
    duration: "3-4 horas",
    difficulty: "Fácil",
    category: "Ecoturismo",
    highlights: ["Ecosistema de manglar", "Fauna local", "Experiencia relajante"],
    image: {
      src: images.tourManglaresLancha,
      alt: "Guía local remando una canoa de madera con viajeros por un estero de manglar",
    },
  },
  {
    id: 2,
    name: "Tour Manglares en Kayak",
    price: 70000,
    description:
      "Aventura activa remando por los canales de manglar. Perfecta para los amantes del deporte y la naturaleza.",
    duration: "4-5 horas",
    difficulty: "Moderada",
    category: "Aventura",
    highlights: ["Ejercicio y naturaleza", "Canales secretos", "Fotografía única"],
    image: {
      src: images.tourManglaresKayak,
      alt: "Dos viajeros en kayak por un canal de manglar en Bahía Málaga",
    },
  },
  {
    id: 3,
    name: "Tour Avistamiento de Plancton Luminoso",
    price: 45000,
    description:
      "Experiencia nocturna mágica observando el fenómeno natural de bioluminiscencia en las aguas del Pacífico.",
    duration: "2-3 horas",
    difficulty: "Fácil",
    category: "Nocturno",
    highlights: ["Fenómeno natural único", "Tour nocturno", "Experiencia mágica"],
    image: {
      src: images.tourPlancton,
      alt: "Mano en el agua nocturna encendiendo plancton bioluminiscente azul junto a una canoa",
    },
  },
  {
    id: 4,
    name: "Tour 2 Cascadas + 2 Playas",
    price: 110000,
    description:
      "Tour completo visitando cascadas La Sierpe y Tres Marías, más las playas Ostional/Juan de Dios y Chucheros.",
    duration: "8-10 horas",
    difficulty: "Moderada",
    category: "Completo",
    highlights: ["4 destinos en 1 día", "Cascadas y playas", "Tour completo"],
    image: {
      src: images.tourCascada,
      alt: "Cascada La Sierpe cayendo desde la selva directo al mar, con una lancha al pie",
    },
  },
  {
    id: 5,
    name: "Tour Avistamiento de Aves",
    price: 60000,
    description: "Descubre la increíble diversidad de aves del Pacífico con guías especializados en ornitología.",
    duration: "4-6 horas",
    difficulty: "Fácil",
    category: "Fauna",
    highlights: ["Más de 50 especies", "Guías especializados", "Binoculares incluidos"],
    image: {
      src: images.tourAves,
      alt: "Tucán posado en una rama musgosa en la selva del Chocó, con un observador de aves al fondo",
    },
  },
  {
    id: 6,
    name: "Tour Avistamiento de Ballenas",
    price: 90000,
    description:
      "Experiencia única observando ballenas jorobadas en su hábitat natural durante la temporada de reproducción.",
    duration: "4-5 horas",
    difficulty: "Fácil",
    category: "Fauna",
    highlights: ["Ballenas jorobadas", "Temporada jul-nov", "Experiencia única"],
    image: {
      src: images.tourBallenas,
      alt: "Cola de ballena jorobada saliendo del agua junto a la lancha y su guía",
    },
  },
  {
    id: 7,
    name: "Tour Avistamiento de Ballenas y Aves",
    price: 110000,
    description: "Combinación perfecta para los amantes de la fauna marina y terrestre. Dos experiencias en una.",
    duration: "6-8 horas",
    difficulty: "Fácil",
    category: "Fauna",
    highlights: ["Ballenas y aves", "Tour combinado", "Máximo avistamiento"],
    image: {
      src: images.heroBahiaMalaga,
      alt: "Ballena jorobada saltando frente a la selva de Bahía Málaga",
      position: "74% 46%",
    },
  },
  {
    id: 8,
    name: "Clases de Surf Individual",
    price: 120000,
    description: "Aprende a surfear con instructor personalizado en las mejores olas del Pacífico colombiano.",
    duration: "2-3 horas",
    difficulty: "Principiante",
    category: "Deportes",
    highlights: ["Instructor personal", "Equipo incluido", "Todos los niveles"],
    image: {
      src: images.tourSurf,
      alt: "Surfista tomando una ola en Ladrilleros con su instructor en la orilla",
      position: "center 64%",
    },
  },
  {
    id: 9,
    name: "Clases de Surf Grupal",
    price: 100000,
    description: "Clases de surf en grupo para compartir la experiencia con otros aventureros.",
    duration: "2-3 horas",
    difficulty: "Principiante",
    category: "Deportes",
    highlights: ["Clases grupales", "Ambiente divertido", "Equipo incluido"],
    image: {
      src: images.destinoPlaya,
      alt: "Playa de arena oscura en Ladrilleros, donde se dan las clases de surf en grupo",
      position: "18% 74%",
    },
  },
  {
    id: 10,
    name: "Avistamiento de Arañas y Ranas Venenosas",
    price: 80000,
    description: "Tour especializado para observar la fauna más exótica del bosque tropical húmedo.",
    duration: "3-4 horas",
    difficulty: "Moderada",
    category: "Fauna",
    highlights: ["Fauna exótica", "Guía especializado", "Seguridad garantizada"],
    image: {
      src: images.tourRanas,
      alt: "Rana venenosa naranja y negra sobre una hoja mojada durante una caminata nocturna",
    },
  },
  {
    id: 11,
    name: "Caminata Ecológica Bosque Los Acantilados",
    price: 55000,
    description: "Senderismo por uno de los bosques más conservados de la región con vistas espectaculares.",
    duration: "4-5 horas",
    difficulty: "Moderada",
    category: "Ecoturismo",
    highlights: ["Bosque primario", "Vistas panorámicas", "Flora endémica"],
    image: {
      src: images.tourCaminata,
      alt: "Grupo con guía caminando un sendero de selva al borde de acantilados sobre el Pacífico",
    },
  },
  {
    id: 12,
    name: "Cata de Viche - 10 Bebidas",
    price: 30000,
    description: "Degustación cultural de viche, la bebida tradicional del Pacífico, en el Museo Vivo.",
    duration: "1-2 horas",
    difficulty: "Fácil",
    category: "Cultural",
    highlights: ["10 variedades", "Experiencia cultural", "Museo Vivo"],
    image: {
      src: images.culturaArtesanias,
      alt: "Botellas de viche artesanal junto a artesanías",
    },
  },
  {
    id: 13,
    name: "Cata de Viche - 24 Bebidas",
    price: 50000,
    description: "Experiencia completa de degustación con 24 variedades de viche y explicación cultural detallada.",
    duration: "2-3 horas",
    difficulty: "Fácil",
    category: "Cultural",
    highlights: ["24 variedades", "Experiencia premium", "Historia y cultura"],
    image: {
      src: images.culturaGastronomia,
      alt: "Mesa de cocina del Pacífico con una botella de viche",
    },
  },
]

export const destinations: Destination[] = [
  {
    name: "Juanchaco",
    description:
      "Playa paradisíaca con aguas cristalinas y arena negra volcánica. Perfecto para relajarse y disfrutar de la naturaleza.",
    image: {
      src: images.destinoPlaya,
      alt: "Acantilado de arenisca y palmas sobre la playa de Juanchaco",
      position: "76% 42%",
    },
    duration: "2-3 días",
    rating: 4.9,
    highlights: ["Playa virgen", "Avistamiento de ballenas", "Gastronomía local"],
    videoSrc: "/videos/destinos/destino-juanchaco.mp4",
    videoPoster: "/videos/destinos/destino-juanchaco-poster.jpg",
  },
  {
    name: "Bahía Málaga",
    description:
      "Santuario natural donde las ballenas jorobadas llegan a reproducirse. Una experiencia única e inolvidable.",
    image: {
      src: images.heroBahiaMalaga,
      alt: "Ballena jorobada saltando en Bahía Málaga frente a la selva",
      position: "48% 46%",
    },
    duration: "3-4 días",
    rating: 5.0,
    highlights: ["Ballenas jorobadas", "Biodiversidad marina", "Ecoturismo"],
    videoSrc: "/videos/destinos/destino-bahia-malaga.mp4",
    videoPoster: "/videos/destinos/destino-bahia-malaga-poster.jpg",
  },
  {
    name: "Ladrilleros",
    description: "Comunidad afrodescendiente con rica cultura y tradiciones. Ideal para el turismo comunitario.",
    image: {
      src: images.tourSurf,
      alt: "Costa de selva y oleaje en Ladrilleros, Pacífico colombiano",
      position: "64% 50%",
    },
    duration: "2-3 días",
    rating: 4.8,
    highlights: ["Cultura afrocolombiana", "Artesanías", "Música tradicional"],
    videoSrc: "/videos/destinos/destino-ladrilleros.mp4",
    videoPoster: "/videos/destinos/destino-ladrilleros-poster.jpg",
  },
  {
    name: "Isla Gorgona",
    description:
      "Parque Nacional Natural con increíble biodiversidad marina y terrestre. Paraíso para los amantes del buceo.",
    image: {
      src: images.destinoGorgona,
      alt: "Vista aérea de Isla Gorgona cubierta de selva en medio del Pacífico",
      position: "46% 42%",
    },
    duration: "4-5 días",
    rating: 4.9,
    highlights: ["Buceo", "Fauna endémica", "Investigación marina"],
    videoSrc: "/videos/destinos/destino-isla-gorgona.mp4",
    videoPoster: "/videos/destinos/destino-isla-gorgona-poster.jpg",
  },
]

export const culturalAspects: CulturalAspect[] = [
  {
    title: "Música y Danza",
    description: "Ritmos ancestrales como la chirimía, currulao y marimba que llenan de vida cada celebración.",
    image: {
      src: images.culturaMarimba,
      alt: "Marimba de chonta y baile de currulao en el Pacífico",
      position: "16% 82%",
    },
  },
  {
    title: "Gastronomía",
    description: "Sabores únicos del mar y la selva: pescado encocado, sancocho de pescado y frutas exóticas.",
    image: {
      src: images.culturaGastronomia,
      alt: "Encocado de piangua, pescado frito, arroz con coco y patacones sobre mesa de madera",
      position: "center 55%",
    },
  },
  {
    title: "Artesanías",
    description: "Trabajos en madera, tejidos en werregue y joyería que reflejan la identidad del Pacífico.",
    image: {
      src: images.culturaArtesanias,
      alt: "Manos de artesano tejiendo un canasto de paja tetera junto a botellas de viche",
      position: "55% 48%",
    },
  },
]

export const packages: TravelPackage[] = [
  {
    id: 1,
    name: "Escapada a Juanchaco",
    subtitle: "Relax y Naturaleza",
    duration: "3 días / 2 noches",
    price: 450000,
    originalPrice: 550000,
    rating: 4.9,
    reviews: 127,
    image: {
      src: images.tourBallenas,
      alt: "Guía señalando una ballena jorobada durante el avistamiento incluido en la escapada",
      position: "68% 42%",
    },
    badge: "Más Popular",
    includes: [
      "Transporte desde Buenaventura",
      "Alojamiento en cabaña frente al mar",
      "Todas las comidas",
      "Tour de avistamiento de ballenas incluido",
      "Tour de manglares en lancha",
      "Cata de viche en Museo Vivo",
      "Actividades acuáticas",
      "Guía local especializado",
    ],
    highlights: ["Playa privada", "Avistamiento garantizado", "Gastronomía local"],
  },
  {
    id: 2,
    name: "Aventura en Bahía Málaga",
    subtitle: "Ecoturismo Premium",
    duration: "4 días / 3 noches",
    price: 680000,
    originalPrice: 780000,
    rating: 5.0,
    reviews: 89,
    image: {
      src: images.tourManglaresKayak,
      alt: "Kayaks en los manglares de Bahía Málaga",
      position: "62% 48%",
    },
    badge: "Recomendado",
    includes: [
      "Transporte aéreo y marítimo",
      "Hospedaje en ecolodge",
      "Pensión completa",
      "Buceo con snorkel",
      "Caminatas ecológicas",
      "Observación de fauna",
      "Seguro de viaje",
    ],
    highlights: ["Biodiversidad única", "Experiencia premium", "Grupos pequeños"],
  },
  {
    id: 3,
    name: "Inmersión Cultural",
    subtitle: "Turismo Comunitario",
    duration: "5 días / 4 noches",
    price: 520000,
    originalPrice: 620000,
    rating: 4.8,
    reviews: 156,
    image: {
      src: images.culturaMarimba,
      alt: "Música de marimba y currulao en una comunidad del Pacífico",
      position: "28% 68%",
    },
    badge: "Auténtico",
    includes: [
      "Estadía con familias locales",
      "Talleres de artesanías",
      "Clases de cocina tradicional",
      "Participación en festivales",
      "Intercambio cultural",
      "Productos artesanales incluidos",
    ],
    highlights: ["Experiencia auténtica", "Apoyo comunitario", "Intercambio cultural"],
  },
]

export const posts: Post[] = [
  {
    id: 1,
    title: "Mejor época para avistar ballenas en el Pacífico colombiano",
    excerpt:
      "Descubre cuándo es el momento perfecto para presenciar el espectáculo natural más impresionante del Pacífico: la llegada de las ballenas jorobadas.",
    image: {
      src: images.tourBallenas,
      alt: "Cola de ballena jorobada en el Pacífico colombiano",
      position: "22% 38%",
    },
    category: "Fauna Marina",
    date: "15 de Marzo, 2024",
    readTime: "5 min",
    views: 1250,
    featured: true,
  },
  {
    id: 2,
    title: "Gastronomía del Pacífico: Sabores que conquistan",
    excerpt:
      "Un recorrido por los platos más representativos de la región, desde el pescado encocado hasta las frutas exóticas que solo encontrarás aquí.",
    image: {
      src: images.culturaGastronomia,
      alt: "Platos típicos del Pacífico colombiano",
      position: "center 42%",
    },
    category: "Gastronomía",
    date: "10 de Marzo, 2024",
    readTime: "7 min",
    views: 890,
    featured: false,
  },
  {
    id: 3,
    title: "Tradiciones ancestrales: La música del Pacífico",
    excerpt:
      "Conoce los ritmos tradicionales como la chirimía y el currulao, expresiones culturales que mantienen viva la identidad de las comunidades afrodescendientes.",
    image: {
      src: images.culturaMarimba,
      alt: "Marimba de chonta y cununos",
      position: "78% 28%",
    },
    category: "Cultura",
    date: "5 de Marzo, 2024",
    readTime: "6 min",
    views: 720,
    featured: false,
  },
  {
    id: 4,
    title: "Ecoturismo responsable en Bahía Málaga",
    excerpt:
      "Aprende cómo disfrutar de la naturaleza de manera sostenible y contribuir a la conservación de este ecosistema único.",
    image: {
      src: images.tourManglaresLancha,
      alt: "Canoa a remo en los manglares",
      position: "70% 40%",
    },
    category: "Ecoturismo",
    date: "28 de Febrero, 2024",
    readTime: "8 min",
    views: 650,
    featured: false,
  },
  {
    id: 5,
    title: "Guía completa para tu primera visita a Juanchaco",
    excerpt:
      "Todo lo que necesitas saber para planificar tu viaje a este paraíso del Pacífico: qué llevar, qué esperar y cómo aprovechar al máximo tu estadía.",
    image: {
      src: images.destinoPlaya,
      alt: "Playa de Juanchaco–Ladrilleros",
      position: "48% 82%",
    },
    category: "Guías de Viaje",
    date: "20 de Febrero, 2024",
    readTime: "10 min",
    views: 1100,
    featured: false,
  },
  {
    id: 6,
    title: "Artesanías del Pacífico: Arte que cuenta historias",
    excerpt:
      "Descubre el trabajo artesanal de las comunidades locales, desde los tejidos en werregue hasta las tallas en madera que reflejan la cosmovisión del Pacífico.",
    image: {
      src: images.culturaArtesanias,
      alt: "Artesano tejiendo paja tetera",
      position: "36% 62%",
    },
    category: "Artesanías",
    date: "15 de Febrero, 2024",
    readTime: "5 min",
    views: 480,
    featured: false,
  },
]

export const postCategories = [
  "Todos",
  "Fauna Marina",
  "Gastronomía",
  "Cultura",
  "Ecoturismo",
  "Guías de Viaje",
  "Artesanías",
]

export const testimonials: Testimonial[] = [
  {
    name: "María González",
    location: "Bogotá, Colombia",
    rating: 5,
    text: "Increíble experiencia en Juanchaco. La atención de Viajeros L&M fue excepcional desde el primer momento. Ver las ballenas jorobadas fue algo mágico que nunca olvidaré. Definitivamente regresaremos.",
    trip: "Escapada a Juanchaco",
  },
  {
    name: "Carlos Rodríguez",
    location: "Medellín, Colombia",
    rating: 5,
    text: "El paquete de inmersión cultural superó todas nuestras expectativas. Compartir con las comunidades locales, aprender sobre sus tradiciones y disfrutar de su gastronomía fue una experiencia transformadora.",
    trip: "Inmersión Cultural",
  },
  {
    name: "Ana Martínez",
    location: "Cali, Colombia",
    rating: 5,
    text: "Bahía Málaga es un paraíso. La organización fue perfecta, el ecolodge espectacular y las actividades de buceo inolvidables. Los guías locales conocen cada rincón y comparten su amor por la región.",
    trip: "Aventura en Bahía Málaga",
  },
  {
    name: "Luis Herrera",
    location: "Barranquilla, Colombia",
    rating: 5,
    text: "Viajamos en familia y fue perfecto para todos. Los niños disfrutaron muchísimo las actividades acuáticas y nosotros nos relajamos en un entorno natural único. Excelente relación calidad-precio.",
    trip: "Escapada Familiar",
  },
  {
    name: "Patricia Silva",
    location: "Bucaramanga, Colombia",
    rating: 5,
    text: "Como fotógrafa, quedé fascinada con la biodiversidad del Pacífico. Cada amanecer y atardecer era una postal. El equipo de L&M me llevó a los mejores spots para capturar la esencia de la región.",
    trip: "Tour Fotográfico",
  },
  {
    name: "Roberto Jiménez",
    location: "Cartagena, Colombia",
    rating: 5,
    text: "Celebramos nuestro aniversario en el Pacífico y fue mágico. La atención personalizada, las cenas románticas frente al mar y los paseos en lancha hicieron de este viaje algo muy especial.",
    trip: "Escapada Romántica",
  },
]

export const heroImage: GalleryImage = {
  src: images.heroBahiaMalaga,
  alt: "Ballena jorobada saltando en Bahía Málaga frente a montañas de selva, con una lancha de viajeros a distancia",
  position: "60% 50%",
}

export const cultureImage: GalleryImage = {
  src: images.culturaMarimba,
  alt: "Músicos afrocolombianos con marimba de chonta y cununos, y una mujer bailando currulao",
  position: "50% 35%",
}

export const nightImage: GalleryImage = {
  src: images.tourPlancton,
  alt: "Mano en el agua nocturna encendiendo plancton bioluminiscente azul junto a una canoa",
}
