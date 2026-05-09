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
    <section className="relative overflow-hidden bg-background py-20 text-agencyText md:py-28" suppressHydrationWarning>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(101,139,111,0.16),transparent_30%),radial-gradient(circle_at_80%_20%,rgba(153,174,173,0.14),transparent_24%)]" suppressHydrationWarning />
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="order-2 lg:order-1"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-4 py-1.5 text-xs font-medium text-agencyText/70 backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-linear-to-br from-agencySecondary/50 to-agencyPrimary/50" />
                Why choose us
              </span>

            <h2 className="mt-6 max-w-xl text-4xl font-black leading-[1.04] tracking-[-0.05em] text-agencyText md:text-5xl lg:text-6xl">
              <TextType
                    text={[
                      "Modern web work that feels thoughtful, not overworked.",
                      "We keep it simple, practical, and human.",]}
                    className="text-agencyPrimary"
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

            <p className="mt-5 max-w-xl text-base leading-7 text-agencyText/70 md:text-lg">
              We keep things practical: a clear process, a clean visual system, and enough polish to make the work feel human.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {highlights.map((item) => (
                <div key={item.label} className="rounded-lg border border-border bg-background/80 p-4 shadow-[0_12px_30px_-22px_rgba(40,54,61,0.22)] backdrop-blur">
                  <div className="text-2xl font-black tracking-tight text-primary">{item.value}</div>
                  <div className="mt-1 text-sm leading-6 text-agencyText/70">{item.label}</div>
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
                  className="flex items-start gap-3 rounded-lg border border-border bg-background/80 p-4 shadow-[0_12px_30px_-22px_rgba(40,54,61,0.22)] backdrop-blur"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <h3 className="text-base font-bold text-agencyText">{feature.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-agencyText/70">{feature.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/"
                    className="group inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-background shadow-[0_16px_36px_-18px_rgba(101,139,111,0.55)] transition hover:-translate-y-0.5 hover:bg-primary/90"
                    suppressHydrationWarning
                  >
                    Learn more
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Link>
              <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-background/80 px-4 py-3 text-sm font-medium text-agencyText/75 shadow-sm">
                <ShieldCheck className="h-4 w-4 text-primary" />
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
              className="relative overflow-hidden rounded-lg border border-border bg-background p-3 shadow-[0_24px_80px_-30px_rgba(40,54,61,0.22)]"
            >
              <div className="grid gap-3 md:grid-cols-[1.05fr_0.95fr]">
                <div className="relative overflow-hidden rounded-md">
                  <img
                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop"
                    alt="Team collaborating on a modern website"
                    className="h-full min-h-90 w-full object-cover transition duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-agencyText/55 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-md bg-background/90 px-4 py-3 shadow-lg backdrop-blur">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-[0.2em] text-agencyText/60">Creative delivery</div>
                      <div className="mt-1 text-sm font-bold text-agencyText">Design + Development</div>
                    </div>
                    <BadgeCheck className="h-5 w-5 text-primary" />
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

                  <div className="rounded-md border border-border bg-agencyText p-5 text-background shadow-[0_18px_40px_-24px_rgba(40,54,61,0.45)]">
                    <div className="flex items-center justify-between text-sm text-background/70">
                      <span>What clients notice</span>
                      <span>98%</span>
                    </div>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-background/10">
                      <div className="h-full w-[98%] rounded-full bg-primary" />
                    </div>
                    <div className="mt-5 flex items-center gap-3">
                      <div className="flex -space-x-3">
                        {[
                          "https://i.pravatar.cc/120?img=11",
                          "https://i.pravatar.cc/120?img=32",
                          "https://i.pravatar.cc/120?img=47",
                        ].map((src, index) => (
                          <div key={index} className="h-10 w-10 overflow-hidden rounded-full border-2 border-agencyText bg-agencyText/80">
                            <img src={src} alt="Client avatar" className="h-full w-full object-cover" />
                          </div>
                        ))}
                      </div>
                      <div>
                        <div className="text-sm font-semibold">Easy to work with</div>
                        <div className="text-xs text-background/65">Clear feedback, no overcomplication</div>
                      </div>
                    </div>
                    <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                      <div className="rounded-md bg-background/8 p-3">
                        <Users className="mb-2 h-4 w-4 text-primary" />
                        <div className="font-semibold">Collaborative</div>
                        <div className="text-background/65">We keep you in the loop</div>
                      </div>
                      <div className="rounded-md bg-background/8 p-3">
                        <ShieldCheck className="mb-2 h-4 w-4 text-primary" />
                        <div className="font-semibold">Reliable</div>
                        <div className="text-background/65">No messy handoff</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div aria-hidden className="pointer-events-none absolute -left-20 -top-20 h-52 w-52 rounded-full bg-primary/8 blur-3xl" />
              <div aria-hidden className="pointer-events-none absolute -bottom-24 -right-16 h-60 w-60 rounded-full bg-agencyText/8 blur-3xl" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
