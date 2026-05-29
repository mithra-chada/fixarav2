'use client'

import { motion } from "framer-motion"
import { SubNav } from "@/components/ui/SubNav"
import { CategoriesCarousel } from "@/components/sections/CategoriesCarousel"
import Link from "next/link"

const F = {
  heading: { fontFamily: "var(--font-space-grotesk), sans-serif" },
  mono:    { fontFamily: "var(--font-ibm-plex-mono), monospace" },
  body:    { fontFamily: "var(--font-inter), sans-serif" },
}

export default function CategoriesPage() {
  const headlineWords = "Every skill your floor needs.".split(" ")

  return (
    <div className="w-full text-white bg-[#030303] pt-16" style={F.body}>
      {/* Sub Nav */}
      <SubNav title="Categories" />

      {/* Hero Block (bg #030303) */}
      <section className="relative py-32 px-6 md:px-16 overflow-hidden">
        {/* Dot-grid texture */}
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        {/* Vignette */}
        <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_80%_60%_at_50%_60%,transparent_30%,#030303_100%)]" />

        <div className="max-w-6xl mx-auto flex justify-center relative z-10">
          {/* Glass Form Container */}
          <div
            style={{
              background: 'rgba(255,255,255,0.06)',
              backdropFilter: 'blur(32px) saturate(200%)',
              WebkitBackdropFilter: 'blur(32px) saturate(200%)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '24px',
              padding: '48px',
              boxShadow: `
                0 4px 12px rgba(0,0,0,0.25),
                0 16px 40px rgba(0,0,0,0.20),
                inset 0 1px 0 rgba(255,255,255,0.10)
              `,
              maxWidth: '760px',
              width: '100%',
            }}
            className="text-center"
          >
            {/* Headline BlurIn */}
            <h1
              className="text-5xl md:text-[56px] font-bold tracking-[-0.03em] leading-tight mb-6 text-white"
              style={F.heading}
            >
              {headlineWords.map((word, idx) => (
                <motion.span
                  key={idx}
                  initial={{ filter: "blur(10px)", opacity: 0 }}
                  animate={{ filter: "blur(0px)", opacity: 1 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: "easeOut" }}
                  className="inline-block mr-3"
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            {/* Lead */}
            <p className="text-[#cccccc] text-[18px] md:text-[20px] leading-relaxed mx-auto max-w-xl" style={F.body}>
              15+ machine categories. Hundreds of verified technicians. One platform.
            </p>
          </div>
        </div>
      </section>

      {/* Categories Carousel Section (bg #060606) */}
      <div className="bg-[#060606]">
        <CategoriesCarousel />
      </div>

      {/* Missing Category Callback Section (bg #030303) */}
      <section className="py-32 px-6 md:px-16 bg-[#030303] border-t border-white/[0.06] text-center">
        <div className="max-w-2xl mx-auto flex flex-col items-center">
          
          {/* Glass Blue Badge */}
          <div
            className="mb-8"
            style={{
              background: 'rgba(0,102,204,0.15)',
              backdropFilter: 'blur(16px) saturate(180%)',
              WebkitBackdropFilter: 'blur(16px) saturate(180%)',
              border: '1px solid rgba(0,102,204,0.35)',
              borderRadius: '9999px',
              padding: '6px 14px',
              color: '#2997FF',
              fontSize: '12px',
              fontWeight: '600',
              letterSpacing: '0.5px',
              textTransform: 'uppercase',
            }}
          >
            Can&apos;t find your trade?
          </div>

          <h2 className="text-4xl font-bold text-white mb-6 leading-tight" style={F.heading}>
            Don&apos;t see your machine type?
          </h2>

          <p className="text-[#cccccc] text-[17px] leading-[1.47] mb-10 max-w-lg mx-auto" style={F.body}>
            We are expanding categories based on demand. Tell us what you need and we will prioritise it.
          </p>

          <Link
            href="/contact?subject=Categories"
            className="px-7 py-3.5 rounded-full border border-white/25 hover:border-white/50 text-white text-sm font-semibold transition-all duration-150 active:scale-[0.95] inline-block cursor-pointer"
            style={F.heading}
          >
            Submit a Request
          </Link>
        </div>
      </section>
    </div>
  )
}
