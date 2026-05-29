'use client'

import { useState, useEffect } from "react"
import Link from "next/link"

const F = {
  heading: { fontFamily: "var(--font-space-grotesk), sans-serif" },
  mono:    { fontFamily: "var(--font-ibm-plex-mono), monospace" },
  body:    { fontFamily: "var(--font-inter), sans-serif" },
}

export function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    // Run once on mount
    handleScroll()

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#030303]/85 backdrop-blur-md border-b border-white/[0.08] shadow-lg shadow-black/20"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-16 h-16 flex items-center justify-between gap-6">
        <Link href="/" className="text-[13px] font-bold tracking-widest uppercase text-white select-none" style={F.heading}>
          Fixara
        </Link>

        {/* Central Categories Navigation Links */}
        <div className="flex items-center gap-8 sm:gap-10 md:gap-12 justify-center">
          <Link
            href="/how-it-works"
            className="text-sm text-[#888] hover:text-white transition-colors duration-150 font-semibold tracking-wide"
            style={F.body}
          >
            Platform
          </Link>
          <Link
            href="/categories"
            className="text-sm text-[#888] hover:text-white transition-colors duration-150 font-semibold tracking-wide"
            style={F.body}
          >
            Industries
          </Link>
          <Link
            href="/for-professionals"
            className="text-sm text-[#888] hover:text-white transition-colors duration-150 font-semibold tracking-wide"
            style={F.body}
          >
            Join
          </Link>
        </div>

        <Link
          href="/#waitlist"
          className="text-[13px] px-4 py-1.5 rounded-full bg-[#0066CC] text-white font-semibold hover:bg-[#0071E3] transition-colors whitespace-nowrap active:scale-[0.95] transition-transform duration-150"
          style={F.heading}
        >
          Join Waitlist
        </Link>
      </div>
    </header>
  )
}

