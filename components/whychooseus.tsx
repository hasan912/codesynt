"use client";

import React from "react";
import { motion } from "framer-motion";
import TextType from "./TextType";

import {
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Users,
} from "lucide-react";
import Link from "next/link";

export default function WhyChooseUs() {
  const features = [
    {
      title: "Tailored strategy",
      text: "Every build starts with business goals, not a template.",
    },
    {
      title: "Clean execution",
      text: "Fast-loading layouts with clear structure and sharp UX.",
    },
    {
      title: "Long-term support",
      text: "We design for launch, but also for iteration and growth.",
    },
  ];

  const highlights = [
    {
      value: "150+",
      label: "projects shipped",
    },
    {
      value: "98%",
      label: "client satisfaction",
    },
    {
      value: "24h",
      label: "average response time",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#f7f4ef] py-20 text-slate-900 md:py-28" suppressHydrationWarning>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(245,158,11,0.16),transparent_30%),radial-gradient(circle_at_80%_20%,rgba(15,23,42,0.08),transparent_24%)]" suppressHydrationWarning />
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="order-2 lg:order-1"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-gray-100 px-4 py-1.5 text-xs font-medium text-gray-700 backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-linear-to-br from-orange-100 to-amber-200/50" />
                Why choose us
              </span>

            <h2 className="mt-6 max-w-xl text-4xl font-black leading-[1.04] tracking-[-0.05em] text-[#b9975b] md:text-5xl lg:text-6xl">
              <TextType
                    text={[
                      "Modern web work that feels thoughtful, not overworked.",
                      "We keep it simple, practical, and human.",]}
                    className="text-[#c5a877]"
                    typingSpeed={150}
                    pauseDuration={2000}
                    showCursor
                    cursorCharacter="_"
                    deletingSpeed={100}
                    variableSpeedEnabled={false}
                    variableSpeedMin={60}
                    variableSpeedMax={120}
                    cursorBlinkDuration={0.5} variableSpeed={undefined} onSentenceComplete={undefined}                  />
               
              
            </h2>

            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 md:text-lg">
              We keep things practical: a clear process, a clean visual system, and enough polish to make the work feel human.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {highlights.map((item) => (
                <div key={item.label} className="rounded-lg border border-white/70 bg-white/80 p-4 shadow-[0_12px_30px_-22px_rgba(15,23,42,0.35)] backdrop-blur">
                  <div className="text-2xl font-black tracking-tight text-[#F6D295]">{item.value}</div>
                  <div className="mt-1 text-sm leading-6 text-slate-600">{item.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 space-y-3">
              {features.map((feature) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45 }}
                  className="flex items-start gap-3 rounded-lg border border-white/70 bg-white/80 p-4 shadow-[0_12px_30px_-22px_rgba(15,23,42,0.35)] backdrop-blur"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-agencyOrange" />
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{feature.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">{feature.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/"
                    className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#F6D295] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_16px_36px_-18px_rgba(245,158,11,0.85)] transition hover:-translate-y-0.5 hover:bg-[#ffb53a]"
                    suppressHydrationWarning
                  >
                    Learn more
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Link>
              <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/80 px-4 py-3 text-sm font-medium text-slate-700 shadow-sm">
                <ShieldCheck className="h-4 w-4 text-[#F6D295]" />
                Human process, clean output
              </div>
            </div>
          </motion.div>

          <div className="order-1 relative mt-2 lg:order-2 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-lg border border-white/80 bg-white p-3 shadow-[0_24px_80px_-30px_rgba(15,23,42,0.45)]"
            >
              <div className="grid gap-3 md:grid-cols-[1.05fr_0.95fr]">
                <div className="relative overflow-hidden rounded-md">
                  <img
                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop"
                    alt="Team collaborating on a modern website"
                    className="h-full min-h-90 w-full object-cover transition duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-950/55 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-md bg-white/90 px-4 py-3 shadow-lg backdrop-blur">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Creative delivery</div>
                      <div className="mt-1 text-sm font-bold text-slate-900">Design + Development</div>
                    </div>
                    <BadgeCheck className="h-5 w-5 text-agencyOrange" />
                  </div>
                </div>

                <div className="grid gap-3">
                  <div className="relative overflow-hidden rounded-lg">
                    <img
                      src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop"
                      alt="Laptop workspace with product planning"
                      className="h-44 w-full object-cover transition duration-700 hover:scale-105"
                    />
                  </div>

                  <div className="rounded-md border border-slate-200 bg-slate-950 p-5 text-white shadow-[0_18px_40px_-24px_rgba(15,23,42,0.45)]">
                    <div className="flex items-center justify-between text-sm text-white/70">
                      <span>What clients notice</span>
                      <span>98%</span>
                    </div>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full w-[98%] rounded-full bg-agencyOrange" />
                    </div>
                    <div className="mt-5 flex items-center gap-3">
                      <div className="flex -space-x-3">
                        {[
                          "https://i.pravatar.cc/120?img=11",
                          "https://i.pravatar.cc/120?img=32",
                          "https://i.pravatar.cc/120?img=47",
                        ].map((src, index) => (
                          <div key={index} className="h-10 w-10 overflow-hidden rounded-full border-2 border-slate-950 bg-slate-800">
                            <img src={src} alt="Client avatar" className="h-full w-full object-cover" />
                          </div>
                        ))}
                      </div>
                      <div>
                        <div className="text-sm font-semibold">Easy to work with</div>
                        <div className="text-xs text-white/65">Clear feedback, no overcomplication</div>
                      </div>
                    </div>
                    <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                      <div className="rounded-md bg-white/6 p-3">
                        <Users className="mb-2 h-4 w-4 text-agencyOrange" />
                        <div className="font-semibold">Collaborative</div>
                        <div className="text-white/65">We keep you in the loop</div>
                      </div>
                      <div className="rounded-md bg-white/6 p-3">
                        <ShieldCheck className="mb-2 h-4 w-4 text-agencyOrange" />
                        <div className="font-semibold">Reliable</div>
                        <div className="text-white/65">No messy handoff</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div aria-hidden className="pointer-events-none absolute -left-20 -top-20 h-52 w-52 rounded-full bg-agencyOrange/8 blur-3xl" />
              <div aria-hidden className="pointer-events-none absolute -bottom-24 -right-16 h-60 w-60 rounded-full bg-slate-900/8 blur-3xl" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
