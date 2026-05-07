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
    <section className="relative overflow-hidden bg-[#F6F5F2] py-20 text-gray-900 md:py-32" suppressHydrationWarning>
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
            <div className="relative aspect-4/5 w-full overflow-hidden rounded-xl bg-gray-200 shadow-xl">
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
              className="absolute -bottom-6 -left-2 flex h-44 w-44 flex-col justify-center rounded-xl border-8 border-[#F6F5F2] bg-[#F6D295] p-6 text-white shadow-xl md:-bottom-10 md:-left-6 md:h-52 md:w-52 md:border-12"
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
              <span className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-gray-100 px-4 py-1.5 text-xs font-medium text-gray-700 backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-linear-to-br from-orange-100 to-amber-200/50" />
                About Us
              </span>
            </div>

            <h2 className="mb-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-agencyOrange/40 md:text-5xl lg:text-[52px]">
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

            <div className="mb-10 max-w-xl text-lg leading-relaxed text-gray-700 font-medium">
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
            <div className="mb-10 grid grid-cols-1 gap-8 border-b border-gray-300/50 pb-10 sm:grid-cols-2">
              <div>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-agencyOrange/20 text-agencyOrange/40">
                  <Briefcase className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-gray-900">
                  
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
                <div className="text-sm leading-relaxed text-gray-600 font-medium">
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
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-agencyOrange/20 text-agencyOrange/40">
                  <Target className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-gray-900">
                 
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
                <div className="text-sm leading-relaxed text-gray-600 font-medium">
              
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
                      className="flex items-center gap-3 text-sm font-bold text-gray-800"
                    >
                      <CheckCircle2 className="h-5 w-5 shrink-0 fill-[#F6D295] text-white" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div>
                  <Link
                    href="#"
                    className="group inline-flex items-center gap-2 rounded bg-[#F6D295] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#F6D295]/20 transition hover:bg-[#F6D295]/90"
                    suppressHydrationWarning
                  >
                    More About Us
                    <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Link>
                </div>
              </div>

              <div className="rounded-xl bg-white p-6 shadow-sm">
                <div className="mb-3 flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-agencyOrange text-agencyOrange"
                    />
                  ))}
                </div>
                <div className="mb-1 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-gray-900">
                    4.9
                  </span>
                  <span className="text-lg font-bold text-gray-900">/5.0</span>
                </div>
                <p className="text-sm font-bold text-gray-900">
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
