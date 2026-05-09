"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Target,
  Star,
  Briefcase,
} from "lucide-react";
import { fadeUp, stagger } from "./animations";
import BlurText from "./BlurText";
import SplitText from "./SplitText";
import Link from "next/link";

export default function About() {
  const handleAnimationComplete = () => {
    console.log("Animation completed!");
  };

  return (
    <section className="relative overflow-hidden bg-background py-20 text-agencyText md:py-32" suppressHydrationWarning>
      <div className="mx-auto max-w-7xl px-4 md:px-8" suppressHydrationWarning>
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20"
        >
          {/* Left Column: Image and Card */}
          <motion.div variants={fadeUp} className="relative lg:pr-10 lg:pl-10">
            <div className="relative aspect-4/5 w-full overflow-hidden rounded-xl bg-secondary/25 shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=1000&auto=format&fit=crop"
                alt="Web design agency team"
                className="h-full w-full object-cover"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: -20, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5, ease: "easeOut" }}
              className="absolute -bottom-6 -left-2 flex h-44 w-44 flex-col justify-center rounded-xl border-8 border-background bg-primary p-6 text-background shadow-xl md:-bottom-10 md:-left-6 md:h-52 md:w-52 md:border-12"
            >
              <span className="text-4xl font-bold leading-none md:text-5xl">
                120+
              </span>
              <span className="mt-4 text-sm font-semibold leading-tight md:text-base">
                Long Term Client Partnerships
              </span>
            </motion.div>
          </motion.div>

          {/* Right Column: Content */}
          <motion.div variants={fadeUp} className="flex flex-col">
            <div className="mb-4 flex items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-4 py-1.5 text-xs font-medium text-agencyText/70 backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-linear-to-br from-agencySecondary/50 to-agencyPrimary/50" />
                About Us
              </span>
            </div>

            <h2 className="mb-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-agencyText/95 md:text-5xl lg:text-[52px]">
              <BlurText
                text="Your trusted partner in web design & development"
                delay={200}
                animateBy="words"
                direction="top"
                onAnimationComplete={handleAnimationComplete}
                className="text-[45px] mb-8"
                animationFrom={undefined}
                animationTo={undefined}
              />
            </h2>

            <div className="mb-10 max-w-xl text-lg font-medium leading-relaxed text-agencyText/75">
              <SplitText
                text="We help startups and businesses grow online by delivering clean
              design, efficient code, and reliable digital solutions."
                className="text-lg font-semibold text-center"
                delay={50}
                duration={1.25}
                ease="power3.out"
                splitType="chars"
                from={{ opacity: 0, y: 40 }}
                to={{ opacity: 1, y: 0 }}
                threshold={0.1}
                rootMargin="-100px"
                textAlign="center"
                onLetterAnimationComplete={handleAnimationComplete}
              />
            </div>

            {/* Features Grid */}
            <div className="mb-10 grid grid-cols-1 gap-8 border-b border-border/70 pb-10 sm:grid-cols-2">
              <div>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Briefcase className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-agencyText">
                  
                  <BlurText
                text="Quality That Drives Results"
                delay={200}
                animateBy="words"
                direction="top"
                onAnimationComplete={handleAnimationComplete}
                className="text-lg mb-8"
                animationFrom={undefined}
                animationTo={undefined}
              />
                </h3>
                <div className="text-sm font-medium leading-relaxed text-agencyText/70">
                  <SplitText
                text=" We work as your long-term digital partner, understanding your
                  goals."
                className="text-sm font-semibold text-center"
                delay={50}
                duration={1.25}
                ease="power3.out"
                splitType="chars"
                from={{ opacity: 0, y: 40 }}
                to={{ opacity: 1, y: 0 }}
                threshold={0.1}
                rootMargin="-100px"
                textAlign="center"
                onLetterAnimationComplete={handleAnimationComplete}
              />
                </div>
              </div>
              <div>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Target className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-agencyText">
                 
                  <BlurText
                text=" Partnership You Can Rely On"
                delay={200}
                animateBy="words"
                direction="top"
                onAnimationComplete={handleAnimationComplete}
                className="text-lg mb-8"
                animationFrom={undefined}
                animationTo={undefined}
              />
                </h3>
                <div className="text-sm font-medium leading-relaxed text-agencyText/70">
              
                  <SplitText
                text=" We focus on performance, usability, and scalability."
                className="text-sm font-semibold text-center"
                delay={50}
                duration={1.25}
                ease="power3.out"
                splitType="chars"
                from={{ opacity: 0, y: 40 }}
                to={{ opacity: 1, y: 0 }}
                threshold={0.1}
                rootMargin="-100px"
                textAlign="center"
                onLetterAnimationComplete={handleAnimationComplete}
              />
                </div>
              </div>
            </div>

            {/* Bottom Section: List, Button, Rating */}
            <div className="mb-10 grid grid-cols-1 items-end gap-10 sm:grid-cols-2">
              <div className="flex flex-col gap-8">
                <ul className="flex flex-col gap-3">
                  {[
                    "Strategy and design to development",
                    "Websites focused on performance",
                    "We support you beyond launch",
                  ].map((item, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-3 text-sm font-bold text-agencyText/90"
                    >
                      <CheckCircle2 className="h-5 w-5 shrink-0 fill-primary text-background" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div>
                  <Link
                    href="#"
                    className="group inline-flex items-center gap-2 rounded bg-primary px-7 py-3.5 text-sm font-bold text-background shadow-lg shadow-primary/20 transition hover:bg-primary/90"
                    suppressHydrationWarning
                  >
                    More About Us
                    <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Link>
                </div>
              </div>

              <div className="rounded-xl bg-background p-6 shadow-sm">
                <div className="mb-3 flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-primary text-primary"
                    />
                  ))}
                </div>
                <div className="mb-1 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-agencyText">
                    4.9
                  </span>
                  <span className="text-lg font-bold text-agencyText">/5.0</span>
                </div>
                <p className="text-sm font-bold text-agencyText">
                  Average Website Ratings
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
