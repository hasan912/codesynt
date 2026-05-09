"use client"

import React from "react"
import { motion } from "framer-motion"
import { Code2, ShoppingCart, ArrowUpRight, CheckCircle2 } from "lucide-react"
import { fadeUp, stagger } from "./animations"
import { GradientCard } from "@/components/gradient-card"; // Adjust path as needed
import { Button } from "@/components/ui/button"

type Service = {
  title: string
  description: string
  icon: React.ReactNode
}

const cardData = [
  {
    badgeText: "Expert Development",
    badgeColor: "#F59E0B", // Amber
    title: "Web Development",
    description: "Create stunning, responsive websites and web applications with cutting-edge technologies. From custom designs to full-stack solutions, we build digital experiences that engage users and drive business growth.",
    ctaText: "View More",
    ctaHref: "#",
    imageUrl: "/service2.png", // Web development image
    gradient: "orange" as const,
  },
  {
    badgeText: "E-Commerce Solutions",
    badgeColor: "#10B981", // Green
    title: "E-Commerce",
    description: "Build powerful online stores with WooCommerce, Shopify, and WordPress. We specialize in creating secure, scalable e-commerce platforms optimized for conversions, payments, and inventory management.",
    ctaText: "View More",
    ctaHref: "#",
    imageUrl: "/service1.png", // E-commerce image
    gradient: "green" as const,
  },
  {
    badgeText: "WordPress Excellence",
    badgeColor: "#8B5CF6", // Purple
    title: "WordPress",
    description: "Leverage the world's most popular CMS to create flexible, SEO-friendly websites. Custom themes, plugins development, and maintenance services to keep your site running smoothly and secure.",
    ctaText: "View More",
    ctaHref: "#",
    imageUrl: "/serivce3.png", // WordPress image
    gradient: "purple" as const,
  },
];
export default function Services() {
  return (
    <section className="relative overflow-hidden bg-background py-20 md:py-28" suppressHydrationWarning>
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-150 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
        suppressHydrationWarning
      />

      <div className="relative mx-auto max-w-7xl px-4 md:px-8" suppressHydrationWarning>
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
        >
          <motion.div variants={fadeUp} className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-4 py-1.5 text-xs font-medium text-agencyText/70 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-linear-to-br from-agencySecondary/50 to-agencyPrimary/50" />
              Our Services
            </span>
            <h2 className="mt-4 text-balance text-3xl font-extrabold leading-tight tracking-tight text-agencyText md:text-5xl">
              Powerful web services that <span className="bg-linear-to-br from-agencyPrimary to-agencySecondary bg-clip-text text-transparent">drive real results</span>
            </h2>
          </motion.div>

          <motion.p variants={fadeUp} className="max-w-md text-pretty leading-relaxed text-agencyText/70">
            We combine creativity, technology, and strategy to deliver custom solutions that elevate your brand and
            accelerate digital success.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {cardData.map((card, index) => (
          <GradientCard
            key={index}
            badgeText={card.badgeText}
            badgeColor={card.badgeColor}
            title={card.title}
            description={card.description}
            ctaText={card.ctaText}
            ctaHref={card.ctaHref}
            imageUrl={card.imageUrl}
            gradient={card.gradient}
          />
        ))}
        </motion.div>

        {/* View All Services Button */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
          className="mt-16 flex justify-center"
        >
          <Button
            size="lg"
            className="bg-linear-to-br from-agencyPrimary to-agencySecondary px-8 py-6 text-base font-semibold text-background shadow-lg transition-all duration-300 hover:shadow-xl"
          >
            View All Services
            <ArrowUpRight className="ml-2 h-5 w-5" />
          </Button>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={stagger}
          className="mt-16 grid grid-cols-1 text-shadow-gray-800 gap-6 border-t border-white/10 pt-10 sm:grid-cols-3"
        >
          {[
            { label: "Websites & Web Apps Launched", value: "400+" },
            { label: "Uptime Across All Websites", value: "99.8%" },
            { label: "Continuous Monitoring & Support", value: "24/7" },
          ].map((stat) => (
            <motion.div key={stat.label} variants={fadeUp} className="flex items-start gap-4">
              <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="text-3xl font-extrabold text-agencyText md:text-4xl">{stat.value}</p>
                <p className="mt-1 text-sm text-agencyText/65">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
