"use client"

import React from "react"
import { Sparkles } from "lucide-react"

export default function Footer() {
  const cols = [
    { title: "Company", links: ["About Us", "Services", "Portfolio", "Careers"] },
    { title: "Resources", links: ["Blog", "Case Studies", "Documentation", "Help Center"] },
    { title: "Contact", links: ["hello@webly.com", "+1 (555) 010-2024", "New York, USA"] },
  ]

  return (
    <footer className="border-t border-gray-200 bg-white text-gray-900">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div>
            <a href="#" className="flex items-center gap-2 text-xl font-bold">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-agencyOrange">
                <Sparkles className="h-4 w-4" />
              </span>
              Webly<span className="text-agencyOrange">.</span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-gray-600">
              Code with purpose, design with passion, and build websites that drive results.
            </p>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-900">{col.title}</h4>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-gray-600 transition hover:text-agencyOrange">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 md:flex-row md:items-center">
          <p className="text-xs text-gray-600">© {new Date().getFullYear()} Webly Studio. All rights reserved.</p>
          <ul className="flex flex-wrap gap-6 text-xs text-gray-600">
            <li>
              <a href="#" className="transition hover:text-agencyOrange">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="transition hover:text-agencyOrange">
                Terms of Service
              </a>
            </li>
            <li>
              <a href="#" className="transition hover:text-agencyOrange">
                Cookies
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
