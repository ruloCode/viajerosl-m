import { Music, Utensils, Palette } from "lucide-react"
import { culturalAspects, cultureImage } from "@/lib/data"
import { CardReveal } from "@/components/motion/stagger"
import { ParallaxImage } from "@/components/motion/parallax-image"
import { SectionHeading } from "@/components/section-heading"

const icons = [Music, Utensils, Palette]

export default function Culture() {
  return (
    <section id="cultura" className="section-y relative overflow-hidden bg-[#17262C] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(0,178,172,0.2),transparent_52%),radial-gradient(ellipse_at_85%_100%,rgba(200,67,26,0.16),transparent_46%)]" />
      <div className="container-lm relative">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <ParallaxImage
            image={cultureImage}
            reveal
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-[4/5] rounded-brand"
          />
          <div>
            <SectionHeading light eyebrow="Pacífico vivo" title="La magia de nuestra cultura">
              El Pacífico colombiano es mucho más que paisajes espectaculares. Es el hogar de comunidades
              afrodescendientes e indígenas que han preservado tradiciones milenarias, creando una riqueza cultural
              incomparable que te tocará el alma.
            </SectionHeading>
            <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-white/80">
              Cada rincón del Pacífico cuenta una historia. Desde los cantos de trabajo de los pescadores hasta las
              danzas ceremoniales que conectan con los ancestros, aquí la cultura vive y respira en cada momento.
            </p>
            <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-white/80">
              Nuestros viajes te permiten ser parte de esta riqueza cultural, compartiendo con las comunidades locales y
              aprendiendo de sus saberes ancestrales en un intercambio auténtico y respetuoso.
            </p>
            <p className="mt-8 font-heading text-6xl font-normal text-sun">8</p>
            <p className="text-sm text-white/80">Etnias, distintas culturas del territorio</p>
            <a
              href="#paquetes"
              className="mt-8 inline-flex h-12 items-center rounded-full bg-coral px-5 font-medium text-white shadow-[0_8px_20px_-6px_rgba(200,67,26,0.5)] transition duration-300 hover:-translate-y-0.5 hover:bg-coral-600 hover:shadow-[0_12px_26px_-6px_rgba(200,67,26,0.65)]"
            >
              Conoce nuestras experiencias culturales
            </a>
          </div>
        </div>

        <div className="mt-16 grid items-stretch gap-7 md:grid-cols-3">
          {culturalAspects.map((aspect, index) => {
            const Icon = icons[index] ?? Music
            return (
              <CardReveal key={aspect.title} index={index} columns={3}>
                <article className="flex h-full flex-col overflow-hidden rounded-brand border border-white/15 bg-white/[0.07] shadow-[0_1px_2px_rgba(23,38,44,0.2),0_16px_36px_-16px_rgba(23,38,44,0.45),inset_0_0_0_1px_rgba(255,255,255,0.1)] backdrop-blur-md">
                  <ParallaxImage image={aspect.image} sizes="(min-width: 768px) 30vw, 100vw" className="aspect-[4/3]" />
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="flex items-center gap-2 font-heading text-2xl font-medium">
                      <Icon className="h-5 w-5 text-sun" aria-hidden />
                      {aspect.title}
                    </h3>
                    <p className="mt-auto pt-5 text-white/80">{aspect.description}</p>
                  </div>
                </article>
              </CardReveal>
            )
          })}
        </div>

        <blockquote className="mx-auto mt-16 max-w-[28ch] text-center font-heading text-[28px] font-normal italic leading-snug text-sun md:text-4xl">
          “En el Pacífico, cada ola trae una historia, cada canto lleva un mensaje ancestral, y cada sonrisa comparte la
          calidez de nuestra gente.”
          <footer className="mt-4 text-base not-italic text-white/70">Sabiduría del Pacífico</footer>
        </blockquote>
      </div>
    </section>
  )
}
