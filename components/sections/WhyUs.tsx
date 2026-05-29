'use client'

import React, { useState } from "react"
import { ShieldCheck, EyeOff, CreditCard } from "lucide-react"

const F = {
  heading: { fontFamily: "var(--font-space-grotesk), sans-serif" },
  mono:    { fontFamily: "var(--font-ibm-plex-mono), monospace" },
  body:    { fontFamily: "var(--font-inter), sans-serif" },
}

interface GlassCardProps {
  icon: React.ReactNode
  title: string
  body: string
}

function GlassCard({ icon, title, body }: GlassCardProps) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'rgba(255,255,255,0.07)',
        backdropFilter: 'blur(28px) saturate(180%)',
        WebkitBackdropFilter: 'blur(28px) saturate(180%)',
        border: hovered ? '1px solid rgba(255,255,255,0.22)' : '1px solid rgba(255,255,255,0.13)',
        borderRadius: '18px',
        padding: '32px',
        boxShadow: `
          0 4px 16px rgba(0,0,0,0.30),
          0 16px 40px rgba(0,0,0,0.20),
          inset 0 1px 0 rgba(255,255,255,0.10),
          inset 0 -1px 0 rgba(0,0,0,0.15)
        `,
        transform: hovered ? 'translateY(-2px)' : 'translateY(0px)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
      className="text-left"
    >
      <div className="mb-5">{icon}</div>
      <h3 className="text-white text-[17px] font-semibold mb-2" style={F.heading}>
        {title}
      </h3>
      <p className="text-[#cccccc] text-[17px] leading-[1.47]" style={F.body}>
        {body}
      </p>
    </div>
  )
}

export function WhyUs() {
  return (
    <section className="py-32 px-6 md:px-16 bg-[#030303] border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-xl mb-20 text-left">
          <p className="text-[11px] text-[#2997FF] tracking-widest uppercase mb-4 font-semibold" style={F.mono}>
            03 — Why Fixara
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-[1.1] mb-5" style={F.heading}>
            Built for the shop floor.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <GlassCard
            icon={<ShieldCheck className="w-8 h-8 text-[#2997FF]" strokeWidth={1.5} />}
            title="Verified & Vetted"
            body="Every technician is skill-tested, background-checked, and rated by real MSME clients before they reach your floor."
          />
          <GlassCard
            icon={<EyeOff className="w-8 h-8 text-[#2997FF]" strokeWidth={1.5} />}
            title="Anonymous Until Booked"
            body="Browse by skill and machine type. The technician identity is revealed only after you confirm — your data stays protected."
          />
          <GlassCard
            icon={<CreditCard className="w-8 h-8 text-[#2997FF]" strokeWidth={1.5} />}
            title="Pay After the Job"
            body="No upfront payments. You pay only when the work is done and you are satisfied. Transparent pricing, no surprises."
          />
        </div>
      </div>
    </section>
  )
}
