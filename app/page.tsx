import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import Hero from "@/components/sections/Hero"
import About from "@/components/sections/About"
import Services from "@/components/sections/Services"
import Pricing from "@/components/sections/Pricing"
import Portfolio from "@/components/sections/Portfolio"
import Testimonials from "@/components/sections/Testimonials"
import CTA from "@/components/sections/CTA"
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp"

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Pricing />
      <Portfolio />
      <Testimonials />
      <CTA />
      <Footer />
      <FloatingWhatsApp />
    </main>
  )
}