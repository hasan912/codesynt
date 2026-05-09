import CtaStrip from "@/components/CtaStrip"
import Footer from "@/components/Footer"
import Nav from "@/components/Nav"
import Services from "@/components/Services"
import WhyChooseUs from "@/components/whychooseus"

export default function ServicesPage() {
  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <Nav />
      <Services />
      <WhyChooseUs />
      <CtaStrip />
      <Footer />
    </main>
  )
}
