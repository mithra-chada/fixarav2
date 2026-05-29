'use client'

import React from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const F = {
  heading: { fontFamily: "var(--font-space-grotesk), sans-serif" },
  mono:    { fontFamily: "var(--font-ibm-plex-mono), monospace" },
  body:    { fontFamily: "var(--font-inter), sans-serif" },
}

export function ProfessionalsTeaser() {
  const headlineWords = "Turn your skills into steady work.".split(" ")
  const leadWords = "Join Fixara's network of verified industrial technicians. Get matched to real jobs near you, build your reputation, grow your income.".split(" ")

  return (
    <section className="py-24 px-6 md:px-16 bg-[#030303] border-t border-white/[0.06] text-center relative overflow-hidden">
      {/* Light background depth orb to isolate this teaser */}
      <div
        style={{
          width: '160px', height: '160px', borderRadius: '9999px',
          background: 'rgba(0,102,204,0.06)',
          filter: 'blur(72px)',
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          pointerEvents: 'none',
        }}
      />

      <div className="max-w-2xl mx-auto flex flex-col items-center relative z-10">
        {/* Glass Eyebrow Badge */}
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
          For Technicians
        </div>

        {/* Fade-in Headline */}
        <h2
          className="text-4xl md:text-5xl font-bold text-white mb-6 leading-[1.1] text-center"
          style={F.heading}
        >
          {headlineWords.map((word, idx) => (
            <motion.span
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: "easeOut" }}
              className="inline-block mr-3"
            >
              {word}
            </motion.span>
          ))}
        </h2>

        {/* WordPullUp Lead */}
        <p
          className="text-[#cccccc] text-[18px] md:text-[20px] leading-relaxed mb-10 text-center flex flex-wrap justify-center max-w-xl"
          style={F.body}
        >
          {leadWords.map((word, idx) => (
            <motion.span
              key={idx}
              initial={{ y: 15, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.015, ease: "easeOut" }}
              className="inline-block mr-1.5"
            >
              {word}
            </motion.span>
          ))}
        </p>

        {/* CTA Button */}
        <Link
          href="/for-professionals"
          className="group px-7 py-3.5 rounded-full bg-[#0066CC] hover:bg-[#0071E3] text-white text-sm font-semibold transition-all duration-150 active:scale-[0.95] flex items-center gap-2 cursor-pointer"
          style={F.heading}
        >
          Apply as a Technician
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-150" />
        </Link>
      </div>
    </section>
  )
}
