"use client"

import React from "react"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { fadeUp, stagger } from "./animations"

const portfolioItems = [
  { title: "Nordwave — SaaS Platform", category: "Web App", span: "lg:col-span-2" },
  { title: "Atlas Commerce", category: "E-Commerce", span: "" },
  { title: "Lumen Studio", category: "Branding & Web", span: "" },
  { title: "Helio Finance", category: "Fintech Dashboard", span: "lg:col-span-2" },
]

export default function Portfolio() {
  return (
    <section className="relative bg-white py-20 md:py-28" suppressHydrationWarning>
      <div className="mx-auto max-w-7xl px-4 md:px-8" suppressHydrationWarning>
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
        >
          <motion.div variants={fadeUp}>
            <span className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-gray-100 px-4 py-1.5 text-xs font-medium text-gray-700 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-linear-to-br from-orange-100 to-amber-200" />
              Recent Work
            </span>
            <h2 className="mt-4 max-w-2xl text-balance text-3xl font-extrabold leading-tight tracking-tight text-gray-900 md:text-5xl">
              Selected projects that speak <span className="text-transparent bg-clip-text bg-linear-to-br from-orange-100 to-amber-200">for themselves</span>
            </h2>
          </motion.div>

          <motion.a
            variants={fadeUp}
            href="#"
            className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-gray-100 px-6 py-3 text-sm font-semibold text-gray-900 backdrop-blur transition hover:border-agencyOrange/40 hover:text-agencyOrange/40"
          >
            View Full Portfolio
            <ArrowUpRight className="h-4 w-4" />
          </motion.a>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
          className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {portfolioItems.map((item) => (
            <motion.a
              key={item.title}
              href="#"
              variants={fadeUp}
              className={`group relative block overflow-hidden rounded-3xl bg-gray-200 ${item.span}`}
            >
              <div className="aspect-4/3 w-full overflow-hidden bg-gray-200 transition duration-500 group-hover:bg-gray-300">
                <div
                  aria-hidden
                  className="h-full w-full bg-[radial-gradient(circle_at_70%_30%,rgba(245,158,11,0.08),transparent_55%),linear-gradient(135deg,#f3f4f6_0%,#e5e7eb_100%)] transition duration-700 group-hover:scale-105"
                />
              </div>

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-agencyOrange/40">{item.category}</p>
                  <h3 className="mt-1 text-lg font-bold text-gray-900 md:text-xl">{item.title}</h3>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gray-900 text-white transition duration-300 group-hover:bg-agencyOrange/40 group-hover:text-white">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
