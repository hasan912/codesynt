import React from 'react'
import TextType from './TextType'

const Whatwedo = () => {
  return (
    <div>
        <section className="border-y border-border/70 bg-background py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="relative overflow-hidden rounded-4xl border border-border bg-[linear-gradient(180deg,rgba(255,255,255,0.18)_0%,rgba(255,255,255,0.06)_100%)] p-6 md:p-10 lg:p-12">
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,transparent_0,rgba(255,255,255,0.12)_50%,transparent_100%)] opacity-40" />
            <div className="pointer-events-none absolute right-0 top-0 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
            <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-4 py-1.5 text-xs font-medium text-agencyText/70 backdrop-blur">
                  <span className="h-2 w-2 rounded-full bg-linear-to-br from-agencySecondary/50 to-agencyPrimary/50" />
                  What we do
                </span>
                <h2 className="mt-5 text-4xl font-extrabold leading-[1.02] tracking-tight text-agencyText md:text-6xl">
                  <TextType
                    text={[
                      "A full-service agency for businesses that want a sharper digital presence.",]}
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
                <p className="mt-6 max-w-2xl text-base leading-8 text-agencyText/75 md:text-lg">
                  We design, develop, and launch digital experiences that feel refined, perform fast, and guide visitors toward action. From custom web development to Shopify storefronts, WordPress builds, and e-commerce optimization, we shape each website around your goals, audience, and growth plan.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  {[
                    "Strategy",
                    "Design",
                    "Development",
                    "Conversion",
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border bg-background/70 px-4 py-2 text-sm font-medium text-agencyText/80 shadow-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative overflow-hidden rounded-3xl border border-border bg-[linear-gradient(145deg,rgba(34,46,51,0.98)_0%,rgba(68,91,76,0.92)_52%,rgba(115,134,131,0.9)_100%)] p-6 text-background shadow-[0_30px_70px_-28px_rgba(34,46,51,0.55)] md:p-8">
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
                <div className="relative space-y-6">
                  <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">Agency focus</p>
                      <p className="mt-2 text-2xl font-black tracking-tight text-white">Strategy + Design + Development</p>
                    </div>
                    <div className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
                      1 team, full delivery
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      {
                        title: "Custom builds",
                        text: "Made for your brand, not copied from a template.",
                      },
                      {
                        title: "Conversion focus",
                        text: "Clear structure, stronger messaging, better results.",
                      },
                      {
                        title: "Fast delivery",
                        text: "Lean process from planning through launch.",
                      },
                      {
                        title: "Ongoing support",
                        text: "We stay involved after the website goes live.",
                      },
                    ].map((item) => (
                      <div key={item.title} className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
                        <p className="text-sm font-semibold text-white">{item.title}</p>
                        <p className="mt-2 text-sm leading-6 text-white/75">{item.text}</p>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-3 pt-1 text-center">
                    {[
                      { value: "150+", label: "projects" },
                      { value: "98%", label: "client satisfaction" },
                      { value: "24/7", label: "support" },
                    ].map((item) => (
                      <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 px-3 py-4">
                        <div className="text-2xl font-bold tracking-tight text-white">{item.value}</div>
                        <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-white/65">{item.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Whatwedo