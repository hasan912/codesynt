"use client"

import React, { useEffect, useState } from "react"
import { Menu, X, ArrowUpRight, UserRound, BriefcaseBusiness, FolderKanban, Phone } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { CircleMenu } from "@/components/circle-menu"

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()
  const isTransparentPage = pathname === "/" || pathname === "/about"
  const links = [
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Contact", href: "/#contact" },
  ]

  const mobileMenuItems = [
    { label: "About", href: "/about", icon: <UserRound size={18} className="text-foreground" /> },
    { label: "Services", href: "/services", icon: <BriefcaseBusiness size={18} className="text-foreground" /> },
    { label: "Portfolio", href: "/portfolio", icon: <FolderKanban size={18} className="text-foreground" /> },
    { label: "Contact", href: "/#contact", icon: <Phone size={18} className="text-foreground" /> },
  ]

  const toggleMenu = () => setIsOpen(!isOpen)
  const closeMenu = () => setIsOpen(false)

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24)
    }

    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })

    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const shouldUseTransparentNav = isTransparentPage && !isScrolled && !isOpen

  return (
    <header className="fixed top-0 left-0 right-0 z-50" suppressHydrationWarning>
      <nav
        className={`mx-auto mt-4 flex w-[calc(100%-1rem)] max-w-7xl items-center justify-between rounded-full px-4 py-3 transition-all duration-300 md:mt-6 md:w-[calc(100%-2rem)] md:px-8 md:py-4 ${
          shouldUseTransparentNav
            ? "border border-transparent bg-transparent shadow-none backdrop-blur-0"
            : "border border-border/60 bg-background/80 shadow-sm backdrop-blur-md"
        }`}
        suppressHydrationWarning
      >
        <Link href="/" className="flex items-center gap-2 text-lg text-[#F6D295] font-bold tracking-tight" suppressHydrationWarning>
          <span className="text-[#F6D295]">CodeSynt.</span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex" suppressHydrationWarning>
          {links.map((l) => (
            <li key={l.label}>
              <Link href={l.href} className="text-sm font-medium text-white transition hover:text-[#F6D295]" suppressHydrationWarning>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3" suppressHydrationWarning>
          <Link
            href="/#contact"
            className="hidden items-center gap-2 rounded-full border border-border bg-background/70 px-5 py-2.5 text-sm font-medium text-agencyText backdrop-blur-sm transition hover:border-primary hover:bg-primary hover:text-background md:inline-flex"
            suppressHydrationWarning
          >
            Contact Us
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <button
            onClick={toggleMenu}
            className="inline-flex h-10 w-10 items-center bg-white justify-center rounded-full text-agencyText backdrop-blur-sm transition md:hidden"
            aria-label="Open menu"
            suppressHydrationWarning
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-[#283E37]/95 px-4 pb-10 pt-20 md:hidden" suppressHydrationWarning>
          <button onClick={closeMenu} className="absolute top-[37px] text-white right-8" aria-label="Close menu">
            <X className="h-6 w-6" />
          </button>

          <div className="mx-auto flex h-full max-w-7xl flex-col items-center justify-between" suppressHydrationWarning>
            <div className="text-center">
              <p className="text-[10px] uppercase tracking-[0.32em] text-white/65">Navigation</p>
              <p className="mt-2 text-sm text-white/85">Menu button khol kar page select karein</p>
            </div>

            <CircleMenu items={mobileMenuItems} onItemClick={closeMenu} />

            <Link
              href="/#contact"
              className="block rounded-full border border-white/30 px-8 py-3 text-[11px] font-medium uppercase tracking-[0.24em] text-white transition hover:bg-white/10"
              onClick={closeMenu}
              suppressHydrationWarning
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
