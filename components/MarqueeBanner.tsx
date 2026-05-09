"use client"

import React from "react"

export default function MarqueeBanner() {
  const items = [
    "Frontend Development",
    "UI/UX Design",
    "CMS Development",
    "E-Commerce Solutions",
    "Custom Web Apps",
    "SEO Optimization",
  ]

  const Track = () => (
    <ul className="flex shrink-0 items-center gap-12 px-6">
      {items.map((item, i) => (
        <li key={`${item}-${i}`} className="flex items-center gap-12 whitespace-nowrap">
          <span className="text-2xl font-semibold text-agencyText md:text-3xl">{item}</span>
          <span className="inline-flex h-2 w-2 rounded-full bg-primary" aria-hidden />
        </li>
      ))}
    </ul>
  )

  return (
    <section className="relative w-full overflow-hidden border-y border-border bg-primary/5 py-8" suppressHydrationWarning>
      <div className="flex w-max animate-marquee">
        <Track />
        <Track />
      </div>
    </section>
  )
}
