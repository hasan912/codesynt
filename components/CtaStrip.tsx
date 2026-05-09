"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, CheckCircle2, Sparkles } from "lucide-react";
import Link from "next/link";

export default function CtaStrip() {
  return (
    <section className="relative overflow-hidden bg-background py-24 md:py-32" suppressHydrationWarning>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,46,51,0.12),transparent_26%),radial-gradient(circle_at_20%_80%,rgba(68,91,76,0.1),transparent_22%),linear-gradient(180deg,rgba(255,255,255,0.06),transparent_35%)]"
        suppressHydrationWarning
      />

      <div className="mx-auto max-w-7xl px-4 md:px-8" suppressHydrationWarning>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="relative overflow-hidden rounded-4xl border border-border bg-[linear-gradient(160deg,rgba(34,46,51,0.99)_0%,rgba(44,60,56,0.98)_42%,rgba(68,91,76,0.96)_100%)] px-6 py-8 text-background shadow-[0_34px_90px_-34px_rgba(34,46,51,0.8)] md:px-10 md:py-10"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.08),transparent_20%),radial-gradient(circle_at_85%_25%,rgba(255,255,255,0.06),transparent_18%)]" />
          <div className="relative grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-white/75 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-linear-to-br from-agencySecondary/50 to-agencyPrimary/50" />
                Conversion focused web agency
              </div>

              <div className="max-w-3xl space-y-5">
                <h3 className="text-balance text-4xl font-black leading-[1.02] tracking-[-0.05em] text-white md:text-5xl lg:text-6xl">
                  Ready to turn your website into a stronger sales tool?
                </h3>
                <p className="max-w-2xl text-pretty text-base leading-8 text-white/72 md:text-lg">
                  We build websites that feel premium, stay easy to manage, and guide people toward action. If you need a custom site, Shopify store, WordPress build, or e-commerce cleanup, we can shape the right solution.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-background px-7 py-4 text-sm font-semibold text-agencyText shadow-[0_18px_40px_-18px_rgba(255,255,255,0.18)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#e9ede8]"
                >
                  Start Your Project
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-5 py-4 text-sm font-medium text-white/80 shadow-sm backdrop-blur-sm">
                  <BadgeCheck className="h-4 w-4 text-[#d3d8d4]" />
                  Strategy, design, development, launch
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-3">
                {[
                  {
                    title: "Fast turnaround",
                    text: "Lean process from first call to launch.",
                  },
                  {
                    title: "Mobile-first builds",
                    text: "Clean layouts that work beautifully on every screen.",
                  },
                  {
                    title: "Support after launch",
                    text: "We stay available for changes, fixes, and growth.",
                  },
                ].map((item) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-[0_14px_35px_-24px_rgba(0,0,0,0.35)] backdrop-blur-sm"
                  >
                    <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-white">
                      <CheckCircle2 className="h-4 w-4 text-[#d3d8d4]" />
                      {item.title}
                    </div>
                    <p className="text-sm leading-6 text-white/70">
                      {item.text}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-md lg:max-w-none lg:pt-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.94, x: 20 }}
                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-[linear-gradient(155deg,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.04)_100%)] p-6 text-white shadow-[0_30px_70px_-28px_rgba(0,0,0,0.45)] backdrop-blur"
              >
                <div className="relative space-y-6">
                  <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.26em] text-white/70">
                        What you get
                      </p>
                      <p className="mt-2 text-2xl font-black tracking-tight text-white">
                        Clean handoff, clear next steps
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      ["Discovery", "We learn your goals, audience, and services."],
                      ["Design", "We create a clean, modern direction."],
                      ["Development", "We build for speed, structure, and growth."],
                      ["Launch", "We ship and stay available for support."],
                    ].map(([title, text]) => (
                      <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-sm font-semibold text-white">{title}</p>
                        <p className="mt-2 text-sm leading-6 text-white/70">{text}</p>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-3 pt-1 text-center">
                    {[
                      { value: "150+", label: "projects" },
                      { value: "98%", label: "satisfaction" },
                      { value: "24/7", label: "support" },
                    ].map((item) => (
                      <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 px-3 py-4">
                        <div className="text-2xl font-bold tracking-tight text-white">{item.value}</div>
                        <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-white/65">{item.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
