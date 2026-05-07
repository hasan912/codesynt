"use client"

import Nav from "../components/Nav"
import MarqueeBanner from "../components/MarqueeBanner"
import Services from "../components/Services"
import Portfolio from "../components/Portfolio"
import CtaStrip from "../components/CtaStrip"
import Footer from "../components/Footer"
import HeroSection from "@/components/glassmorphism-trust-hero"
import About from "../components/About"
import WhyChooseUs from "@/components/whychooseus"

export default function Page() {
  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <Nav />
      <HeroSection />
      <About />
      <MarqueeBanner />
      <Services />
      <WhyChooseUs/>
      <Portfolio />
      <CtaStrip />
      <Footer />
    </main>
  )
}
       
