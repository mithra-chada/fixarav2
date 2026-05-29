'use client'

import React from "react"
import { Carousel } from "@/components/ui/apple-cards-carousel"

const F = {
  heading: { fontFamily: "var(--font-space-grotesk), sans-serif" },
  mono:    { fontFamily: "var(--font-ibm-plex-mono), monospace" },
  body:    { fontFamily: "var(--font-inter), sans-serif" },
}

interface StepDetailProps {
  step: string
  what: string
  why: string
  detail: string
}

const StepDetail = ({ step, what, why, detail }: StepDetailProps) => (
  <div
    style={{
      background: 'rgba(255,255,255,0.05)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      border: '1px solid rgba(255,255,255,0.10)',
      borderRadius: '24px',
      padding: '32px 48px',
      marginBottom: '16px',
    }}
    className="mx-6 md:mx-12 my-6"
  >
    <p
      style={{
        color: '#2997FF',
        fontSize: '12px',
        fontFamily: 'IBM Plex Mono, monospace',
        fontWeight: '600',
        letterSpacing: '0.3em',
        textTransform: 'uppercase',
        marginBottom: '16px'
      }}
    >
      {step}
    </p>
    <p
      style={{
        color: '#ffffff',
        fontSize: '22px',
        fontFamily: 'Space Grotesk, sans-serif',
        fontWeight: '700',
        marginBottom: '16px'
      }}
    >
      {what}
    </p>
    <p
      style={{
        color: 'rgba(255,255,255,0.65)',
        fontSize: '17px',
        fontFamily: 'Inter, sans-serif',
        lineHeight: '1.6',
        marginBottom: '20px'
      }}
    >
      {why}
    </p>
    <div
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '16px',
        padding: '20px 24px',
        color: 'rgba(255,255,255,0.55)',
        fontSize: '15px',
        fontFamily: 'Inter, sans-serif',
        lineHeight: '1.6',
      }}
    >
      {detail}
    </div>
  </div>
)

const howItWorksData = [
  {
    category: 'Step 01',
    title: 'Post your requirement.',
    src: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?q=80&w=2000',
    content: (
      <StepDetail
        step="Step 01 — You"
        what="Describe the fault in plain language."
        why="No technical jargon needed. Tell us your machine type, what is wrong, and your location. A photo or voice note works too."
        detail="Our intake form is built around how shop-floor workers actually describe problems — not how engineers write manuals. If your CNC is making a noise or your motor will not start, just tell us that."
      />
    )
  },
  {
    category: 'Step 02',
    title: 'We find the right person.',
    src: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2000',
    content: (
      <StepDetail
        step="Step 02 — Fixara"
        what="Matched by skill. Not just availability."
        why="Fixara finds the technician with the exact skill your machine requires. You see ETA and price range before confirming."
        detail="The technician identity is revealed only after you confirm — exactly like a delivery being assigned to your order."
      />
    )
  },
  {
    category: 'Step 03',
    title: 'Track. Fix. Pay.',
    src: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=2000',
    content: (
      <StepDetail
        step="Step 03 — Resolution"
        what="Live ETA. Verified credentials. Pay after."
        why="See the technician name, photo, skill badges, and live arrival tracker. Payment released only after you confirm satisfaction."
        detail="Every job is logged in your service history — building a maintenance record for your machines automatically."
      />
    )
  },
]

export function HowItWorksCarousel() {
  return (
    <section className="py-32 px-6 md:px-16 bg-[#030303] border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto relative">
        <div className="max-w-xl mb-16 text-left">
          <p className="text-[11px] text-[#2997FF] tracking-widest uppercase mb-4 font-semibold" style={F.mono}>
            01 — How It Works
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-[1.1] mb-5" style={F.heading}>
            Three steps. Zero downtime.
          </h2>
          <p className="text-[#888888] text-[17px] leading-[1.47]" style={F.body}>
            Post your requirement. We match you to the right technician. Your machines are back running.
          </p>
        </div>

        <Carousel items={howItWorksData} />
      </div>
    </section>
  )
}
