"use client"

import React from "react"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import Image from "next/image"

const portfolioItems = [
  {
    id: "01",
    title: "MONOLITH INTERIORS",
    category: "ARCHITECTURAL DESIGN",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop",
    description: "A deep dive into minimalist living spaces that prioritize light, shadow, and raw materials.",
    year: "2024"
  },
  {
    id: "02",
    title: "CHRONOS WATCHES",
    category: "BRANDING & WEB",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop",
    description: "Reimagining luxury horology through a digital lens. Precision in every pixel.",
    year: "2024"
  },
  {
    id: "03",
    title: "ATELIER STUDIO",
    category: "VISUAL IDENTITY",
    image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?q=80&w=2067&auto=format&fit=crop",
    description: "Crafting a bespoke visual language for a high-end photography studio.",
    year: "2023"
  },
  {
    id: "04",
    title: "NORDIC LIGHT",
    category: "PRODUCT DESIGN",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop",
    description: "Exploring the intersection of Scandinavian minimalism and modern lighting technology.",
    year: "2023"
  }
]

export default function Portfolio() {
  return (
    <section className="bg-background py-24 md:py-40">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="space-y-32 md:space-y-64">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 md:gap-24 items-center`}
            >
              <div className="w-full md:w-3/5 aspect-[4/5] md:aspect-square relative overflow-hidden group">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700" />
              </div>

              <div className="w-full md:w-2/5 flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-sm font-medium tracking-widest text-primary">{item.id}</span>
                  <div className="h-px w-12 bg-primary/30" />
                  <span className="text-xs uppercase tracking-[0.2em] text-foreground/50">{item.category}</span>
                </div>

                <h3 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tighter mb-8 leading-tight">
                  {item.title}
                </h3>

                <p className="text-lg text-foreground/60 font-light mb-10 leading-relaxed max-w-md">
                  {item.description}
                </p>

                <motion.a
                  href="#"
                  className="group inline-flex items-center gap-4 text-sm uppercase tracking-[0.3em] font-medium"
                  whileHover={{ x: 10 }}
                >
                  View Case Study
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
                </motion.a>

                <div className="mt-12 pt-8 border-t border-foreground/10 flex justify-between items-center">
                  <span className="text-xs text-foreground/40 uppercase tracking-widest">Year: {item.year}</span>
                  <span className="text-xs text-foreground/40 uppercase tracking-widest">Location: Remote</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
