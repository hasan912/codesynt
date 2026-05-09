"use client"

import React, { useState, useRef } from "react"
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion"
import { ArrowRight, ExternalLink } from "lucide-react"
import Image from "next/image"

type Category = "All" | "Web Development" | "Graphic Design" | "E-commerce"

const portfolioItems = [
  {
    id: "01",
    title: "PROJECT ZENITH",
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop",
    description: "A high-performance SaaS platform for global logistics, focusing on real-time data visualization and lightning-fast user experience.",
    year: "2024",
    tech: ["Next.js", "TypeScript", "Node.js"]
  },
  {
    id: "02",
    title: "AURA BRANDING",
    category: "Graphic Design",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=2070&auto=format&fit=crop",
    description: "Minimalist visual identity and brand strategy for a luxury fragrance brand, emphasizing elegance and sensory connection.",
    year: "2024",
    tech: ["Branding", "UI/UX", "Art Direction"]
  },
  {
    id: "03",
    title: "VOGUE STORE",
    category: "E-commerce",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop",
    description: "Next-gen shopping experience with seamless headless architecture, built for high-conversion and premium fashion aesthetics.",
    year: "2024",
    tech: ["Shopify Plus", "React", "Tailwind"]
  },
  {
    id: "04",
    title: "QUANTUM CODE",
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop",
    description: "Blockchain-powered dashboard for real-time asset tracking, combining complex data handling with a clean, monolith interface.",
    year: "2023",
    tech: ["Solidity", "Web3.js", "Vue.js"]
  },
  {
    id: "05",
    title: "ETOS IDENTITY",
    category: "Graphic Design",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071&auto=format&fit=crop",
    description: "Bold, typographic branding for an international architectural firm, reflecting structural strength and creative vision.",
    year: "2023",
    tech: ["Typography", "Logo Design", "Print"]
  },
  {
    id: "06",
    title: "LUXE CART",
    category: "E-commerce",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop",
    description: "Premium jewelry marketplace with 3D product visualization, creating an immersive digital boutique experience.",
    year: "2023",
    tech: ["Magento", "Three.js", "PWA"]
  }
]

const categories: Category[] = ["All", "Web Development", "Graphic Design", "E-commerce"]

function PortfolioCard({ item, index }: { item: typeof portfolioItems[0], index: number }) {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  return (
    <motion.div
      ref={containerRef}
      style={{ opacity }}
      className={`grid items-center gap-10 md:grid-cols-12 md:gap-14 ${index % 2 === 0 ? "" : ""}`}
    >
      <div className={`group relative w-full overflow-hidden rounded-2xl border border-border/70 bg-secondary/10 md:col-span-7 ${index % 2 === 0 ? "md:order-1" : "md:order-2"}`}>
        <motion.div style={{ y }} className="absolute inset-0 w-full h-[120%] -top-[10%]">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover transition-all duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 60vw"
          />
        </motion.div>
        <div className="absolute inset-0 bg-black/35 transition-colors duration-500 group-hover:bg-black/15" />

        <div className="aspect-4/5 md:aspect-16/10" />
        
        <div className="absolute right-0 top-0 z-10 bg-primary px-5 py-2 text-[10px] font-black uppercase tracking-[0.24em] text-primary-foreground">
          {item.category}
        </div>
        
        <div className="absolute bottom-0 left-0 z-10 p-6 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 translate-y-3">
          <div className="flex flex-wrap gap-2">
            {item.tech.map(t => (
              <span key={t} className="border border-white/30 bg-white/10 px-3 py-1 text-[9px] uppercase tracking-widest text-white backdrop-blur-md">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className={`w-full md:col-span-5 ${index % 2 === 0 ? "md:order-2" : "md:order-1"}`}>
        <div className="flex items-center gap-4 mb-6">
          <span className="text-sm font-medium tracking-widest text-primary/80">{item.id}</span>
          <div className="h-px w-12 bg-primary/30" />
          <span className="text-[10px] uppercase tracking-[0.35em] text-foreground/40">{item.year}</span>
        </div>

        <h3 className="mb-6 text-4xl font-light leading-[0.92] tracking-tight md:text-5xl lg:text-6xl">
          {item.title.split(' ')[0]} <br />
          <span className="italic font-normal">{item.title.split(' ').slice(1).join(' ')}</span>
        </h3>

        <p className="mb-8 max-w-md border-l border-primary/20 pl-5 text-base font-light leading-relaxed text-foreground/65 md:text-lg">
          {item.description}
        </p>

        <motion.a
          href="#"
          className="group relative inline-flex w-fit items-center gap-5 overflow-hidden pb-2 text-[11px] font-bold uppercase tracking-[0.38em]"
          whileHover={{ x: 6 }}
        >
          <span>Explore Case</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
          <motion.div 
            className="absolute bottom-0 left-0 h-px w-0 bg-primary transition-all duration-500 group-hover:w-full"
          />
        </motion.a>

        <div className="mt-10 flex items-center gap-7 opacity-30">
          <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-widest font-black">Strategy</span>
            <span className="text-[9px] uppercase tracking-widest">Focused</span>
          </div>
          <div className="h-8 w-px bg-foreground" />
          <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-widest font-black">Design</span>
            <span className="text-[9px] uppercase tracking-widest">Bespoke</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function AgencyPortfolio() {
  const [activeCategory, setActiveCategory] = useState<Category>("All")
  const { scrollYProgress } = useScroll()
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1])

  const filteredItems = activeCategory === "All" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory)

  return (
    <section className="relative overflow-hidden bg-background">
      <motion.div 
        className="fixed left-0 right-0 top-0 z-60 h-1 origin-left bg-primary"
        style={{ scaleX }}
      />

      <div className="container mx-auto px-6 pb-20 pt-32 md:px-12 md:pb-32 md:pt-44 lg:px-20">
        <div className="relative mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-px bg-primary" />
              <span className="text-[10px] uppercase tracking-[0.6em] text-primary font-black">Portfolio Archive</span>
            </div>
            <h1 className="mb-10 text-5xl font-light leading-[0.9] tracking-tight text-agencyText md:text-7xl lg:text-8xl">
              Featured <br />
              <span className="italic font-normal text-primary">Projects</span>
            </h1>
            <p className="max-w-2xl text-base leading-8 text-agencyText/70 md:text-lg">
              Real client work built for growth. Browse selected projects across web development, graphic design, and e-commerce.
            </p>
          </motion.div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-b border-foreground/10 pb-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative py-2 text-[10px] uppercase tracking-[0.28em] transition-all duration-500 ${
                  activeCategory === cat ? "font-black text-primary" : "text-foreground/45 hover:text-foreground"
                }`}
              >
                {cat}
                {activeCategory === cat && (
                  <motion.div 
                    layoutId="activeFilter"
                    className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-primary"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-20 md:space-y-28">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-20 md:space-y-28"
            >
              {filteredItems.map((item, index) => (
                <PortfolioCard key={item.id} item={item} index={index} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative mt-24 border-t border-foreground/10 pt-16 text-left md:mt-32 md:pt-20"
        >
          <div className="absolute right-0 top-0 hidden h-full w-px bg-foreground/5 lg:block" />
          <span className="mb-6 block text-[10px] font-black uppercase tracking-[0.5em] text-primary">Collaboration</span>
          <h2 className="mb-10 text-4xl font-light leading-none tracking-tight md:text-6xl lg:text-7xl">
            HAVE A PROJECT <br />
            <span className="italic">IN MIND?</span>
          </h2>
          <a
            href="/#contact"
            className="group relative inline-flex items-center gap-6 overflow-hidden rounded-full bg-foreground px-10 py-5 text-xs font-black uppercase tracking-[0.35em] text-background transition-all duration-700 hover:bg-primary"
          >
            <span className="relative z-10">Start a conversation</span>
            <ExternalLink className="relative z-10 h-5 w-5 transition-transform group-hover:rotate-45" />
            <div className="absolute inset-0 translate-y-full bg-primary transition-transform duration-500 ease-out group-hover:translate-y-0" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
