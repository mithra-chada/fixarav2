'use client'

import Link from "next/link"

const F = {
  heading: { fontFamily: "var(--font-space-grotesk), sans-serif" },
  mono:    { fontFamily: "var(--font-ibm-plex-mono), monospace" },
  body:    { fontFamily: "var(--font-inter), sans-serif" },
}

export function NavBar() {
  return (
    <div className="fixed top-5 inset-x-0 max-w-2xl mx-auto z-50 px-4">
      <nav
        className="relative flex items-center justify-between gap-6 rounded-full border border-white/8 bg-[#111]/80 backdrop-blur-xl px-6 py-3 shadow-xl shadow-black/40"
      >
        <Link href="/" className="text-[13px] font-bold tracking-widest uppercase text-white select-none" style={F.heading}>
          Fixara
        </Link>

        {/* Central Categories Navigation Links with increased spacing */}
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
      </nav>
    </div>
  )
}

