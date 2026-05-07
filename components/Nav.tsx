"use client"

import React from "react"
import { Menu,  ArrowUpRight } from "lucide-react"
import Link from "next/link"

export default function Nav() {
  const links = ["About Us", "Services", "Blog", "Pages", "Contact Us"]

  return (
    <header className="absolute top-0 left-0 right-0 z-30" suppressHydrationWarning>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 md:px-8 md:py-6" suppressHydrationWarning>
        <Link href="/" className="flex items-center gap-2 text-lg text-[#F6D295] font-bold tracking-tight" suppressHydrationWarning>
        
          <span className="text-[#F6D295]">CodeSynt.</span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex" suppressHydrationWarning>
          {links.map((l) => (
            <li key={l}>
              <Link href="/" className="text-sm font-medium text-white transition hover:text-[#F6D295]" suppressHydrationWarning>
                {l}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3" suppressHydrationWarning>
          <Link
            href="/"
            className="hidden items-center gap-2 rounded-full border border-gray-300 bg-gray-100 px-5 py-2.5 text-sm font-medium text-gray-900 backdrop-blur-sm transition hover:border-[#F6D295] hover:bg-[#F6D295] hover:text-white md:inline-flex"
            suppressHydrationWarning
          >
            Contact Us
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-gray-100 text-gray-900 backdrop-blur-sm md:hidden"
            aria-label="Open menu"
            suppressHydrationWarning
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>
    </header>
  )
}
