import Header from "@/components/header"
import Hero from "@/components/hero"
import BahiaMalagaTours from "@/components/bahia-malaga-tours"
import Destinations from "@/components/destinations"
import Culture from "@/components/culture"
import Packages from "@/components/packages"
import Steps from "@/components/steps"
import Testimonials from "@/components/testimonials"
import Blog from "@/components/blog"
import FinalCta from "@/components/final-cta"
import Footer from "@/components/footer"
import { SHOW_TESTIMONIALS } from "@/lib/site"

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="contenido">
        <Hero />
        <BahiaMalagaTours />
        <Destinations />
        <Culture />
        <Packages />
        <Steps />
        {SHOW_TESTIMONIALS ? <Testimonials /> : null}
        <Blog />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
