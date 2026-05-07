"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, Zap } from "lucide-react";
import TextType from "./TextType";
import Link from "next/link";
export default function CtaStrip() {
  return (
    <section className="relative overflow-hidden bg-[#f7f4ef] py-20 md:py-28" suppressHydrationWarning>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(245,158,11,0.14),transparent_32%),radial-gradient(circle_at_85%_20%,rgba(15,23,42,0.08),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.65),transparent_28%)]"
        suppressHydrationWarning
      />
      <div className="mx-auto max-w-7xl px-4 md:px-8" suppressHydrationWarning>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-2xl border border-white/60 bg-[linear-gradient(135deg,rgba(255,255,255,0.92)_0%,rgba(247,241,231,0.92)_45%,rgba(255,248,236,0.94)_100%)] px-6 py-8 text-gray-900 shadow-[0_24px_70px_-35px_rgba(15,23,42,0.28)] backdrop-blur md:px-10 md:py-10"
        >
          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-gray-100 px-4 py-1.5 text-xs font-medium text-gray-700 backdrop-blur">
                  <span className="h-2 w-2 rounded-full bg-linear-to-br from-orange-100 to-amber-200/50" />
                  Small team, sharp work
                </span>
              </motion.div>

              <div className="max-w-3xl space-y-5">
                <h3 className="text-balance text-4xl font-black leading-[1.05] tracking-[-0.04em] text-[#F6D295] md:text-5xl lg:text-6xl">
                  <TextType
                    text={[
                      "Smart, scalable, and high-performance web solutions",
                      "let's figure it out together."]}
                    className="text-[#F6D295]"
                    typingSpeed={150}
                    pauseDuration={2000}
                    showCursor
                    cursorCharacter="_"
                    deletingSpeed={100}
                    variableSpeedEnabled={false}
                    variableSpeedMin={60}
                    variableSpeedMax={120}
                    cursorBlinkDuration={0.5} variableSpeed={undefined} onSentenceComplete={undefined}                  />
                </h3>
                <p className="max-w-2xl text-pretty text-base leading-7 text-slate-600 md:text-lg">
                  We keep the process simple: clear idea, clean design, honest
                  feedback, and a site that feels like yours rather than a
                  template.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                
                <Link
                  href="#"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F6D295] px-7 py-4 text-sm font-semibold text-white shadow-[0_18px_40px_-18px_rgba(245,158,11,0.9)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#ffb53a]"
                >
                  Start Your Project
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200/80 bg-white/70 px-5 py-4 text-sm font-medium text-slate-700 shadow-sm">
                  <BadgeCheck className="h-4 w-4 text-[#F6D295]" />
                  Built around your brief, not a stock layout
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-3">
                {[
                  {
                    title: "Fast turnaround",
                    text: "Strategy to launch without the usual drag.",
                  },
                  {
                    title: "Responsive by default",
                    text: "Looks sharp across desktop, tablet, and mobile.",
                  },
                  {
                    title: "Conversion-focused",
                    text: "Clear UX that nudges visitors toward action.",
                  },
                ].map((item) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className="rounded-lg border border-white/70 bg-white/75 p-4 shadow-[0_14px_35px_-24px_rgba(15,23,42,0.35)]"
                  >
                    <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-900">
                      <Zap className="h-4 w-4 text-agencyOrange" />
                      {item.title}
                    </div>
                    <p className="text-sm leading-6 text-slate-600">
                      {item.text}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.94, x: 20 }}
                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-xl border border-slate-200/80 bg-[linear-gradient(145deg,rgba(15,23,42,0.98)_0%,rgba(30,41,59,0.92)_52%,rgba(245,158,11,0.92)_100%)] p-6 text-white shadow-[0_30px_70px_-28px_rgba(15,23,42,0.8)]"
              >
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.12),transparent_24%)]"
                />
                <div className="relative space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.26em] text-white/70">
                        How it usually feels
                      </p>
                      <p className="mt-2 text-2xl font-black tracking-tight">
                        Calm process, clear output
                      </p>
                    </div>
                    <div className="rounded-lg border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur">
                      Simple updates
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      [
                        "UX that makes sense",
                        "Visitors should know where to look without thinking.",
                      ],
                      [
                        "Fast, not overbuilt",
                        "We keep the front-end lean and the experience smooth.",
                      ],
                    ].map(([title, text]) => (
                      <div
                        key={title}
                        className="rounded-lg border border-white/12 bg-white/10 p-4 backdrop-blur-sm"
                      >
                        <p className="text-sm font-semibold text-white">
                          {title}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-white/75">
                          {text}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-lg border border-white/12 bg-black/15 p-5 backdrop-blur-sm">
                    <div className="flex items-center justify-between text-sm text-white/70">
                      <span>What we aim for</span>
                      <span>98%</span>
                    </div>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/15">
                      <div className="h-full w-[98%] rounded-full bg-white" />
                    </div>
                    <div className="mt-4 flex items-center justify-between text-sm font-medium text-white/80">
                      <span>Design, build, adjust</span>
                      <span>One small team</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          <div
            aria-hidden
            className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-agencyOrange/8 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-28 -right-24 h-72 w-72 rounded-full bg-slate-900/8 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-8 bottom-4 h-px bg-linear-to-r from-transparent via-white/60 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
