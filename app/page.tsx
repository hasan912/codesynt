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
import { ZoomParallax } from "@/components/zoom-parallax"
import { LandingAccordionItem } from "@/components/interactive-image-accordion"
import Whatwedo from "@/components/Whatwedo"

const homeParallaxImages = [
  {
    src: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop",
    alt: "Creative team planning product strategy",
  },
  {
    src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2000&auto=format&fit=crop",
    alt: "Modern workspace with presentation",
  },
  {
    src: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=2000&auto=format&fit=crop",
    alt: "Developer coding on laptop",
  },
  {
    src: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2000&auto=format&fit=crop",
    alt: "Team collaboration session",
  },
  {
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2000&auto=format&fit=crop",
    alt: "Product and design team discussion",
  },
  {
    src: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2000&auto=format&fit=crop",
    alt: "Agency meeting with client",
  },
]

export default function Page() {
  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <HeroSection />
      <Whatwedo/>
      <ZoomParallax images={homeParallaxImages} />
      <About />
      <MarqueeBanner />
      <Services />
      <LandingAccordionItem />
      <WhyChooseUs />
      <Portfolio />
      <CtaStrip />
    </main>
  )
}
       
