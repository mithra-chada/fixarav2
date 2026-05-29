'use client'

import { useState, useEffect } from "react"
import { useForm } from "react-hook-form"
import { motion } from "framer-motion"
import { SplineScene } from "@/components/ui/splite"
import { Spotlight } from "@/components/ui/spotlight"
import { ArrowRight, ChevronDown, Wrench } from "lucide-react"

const F = {
  heading: { fontFamily: "var(--font-space-grotesk), sans-serif" },
  mono: { fontFamily: "var(--font-ibm-plex-mono), monospace" },
  body: { fontFamily: "var(--font-inter), sans-serif" },
}

interface WaitlistInputs {
  email: string
}

function CountUp({ value }: { value: string }) {
  const [num, setNum] = useState(0)

  // Parse prefix, number, and suffix (e.g. "<", "4", " hrs" or "", "500", "+")
  const match = value.match(/^(\D*)(\d+)(\D*)$/)
  const prefix = match ? match[1] : ""
  const target = match ? parseInt(match[2]) : 0
  const suffix = match ? match[3] : value

  useEffect(() => {
    if (!target) return
    let start = 0
    const duration = 1500 // 1.5 seconds
    const end = target
    const stepTime = Math.max(Math.floor(duration / end), 20)
    const increment = Math.ceil(end / 40) // increase smoothly

    const timer = setInterval(() => {
      start += increment
      if (start >= end) {
        setNum(end)
        clearInterval(timer)
      } else {
        setNum(start)
      }
    }, stepTime)

    return () => clearInterval(timer)
  }, [target])

  return (
    <span>
      {prefix}
      {num}
      {suffix}
    </span>
  )
}

export function HeroSection() {
  const [isFocused, setIsFocused] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<WaitlistInputs>()

  const onSubmit = (data: WaitlistInputs) => {
    console.log("Waitlist Email Submitted:", data.email)
    setIsSubmitted(true)
  }

  const headlineWords = "Industrial expertise, dispatched.".split(" ")
  const leadWords = "Fixara connects MSME manufacturers with verified skilled technicians for machine repair and servicing — dispatched to your shop floor within hours.".split(" ")

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Dot-grid texture */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      {/* Radial vignette over grid */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_80%_60%_at_50%_60%,transparent_30%,#030303_100%)]" />

      {/* SVG Entrance Spotlight */}
      <Spotlight className="-top-60 left-1/2 -translate-x-1/2" fill="white" />

      {/* 3D Robot Background */}
      <div className="absolute inset-0 z-[1] pointer-events-auto">
        <SplineScene
          scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
          className="w-full h-full"
        />
        {/* Soft Vignettes */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-[#030303]/10 to-[#030303]/40 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#030303]/75 via-transparent to-[#030303]/75 pointer-events-none" />
      </div>

      {/* Content Columns Wrapper */}
      <div className="relative z-[2] w-full max-w-6xl mx-auto px-6 md:px-16 pt-32 pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pointer-events-none">

        {/* Left Column Content */}
        <div className="lg:col-span-7 flex flex-col items-start text-left pointer-events-auto">
          {/* Glass Chip Eyebrow */}
          <div
            className="mb-6 select-none"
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
            Launching in India Soon
          </div>

          {/* Staggered BlurIn Headline */}
          <h1
            className="text-5xl md:text-6xl font-bold tracking-[-0.03em] leading-[1.0] mb-5 text-white"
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

          {/* WordPullUp Lead copy */}
          <p className="text-[#cccccc] text-[17px] leading-[1.47] mb-8 max-w-xl flex flex-wrap" style={F.body}>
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

          {/* Form / CTA Row */}
          {!isSubmitted ? (
            <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md">
              <div
                className="flex items-center gap-2 p-1 relative w-full transition-all duration-300 border border-white/10 focus-within:border-[rgba(0,102,204,0.50)] focus-within:ring-[3px] focus-within:ring-[rgba(0,102,204,0.15)]"
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  borderRadius: '9999px',
                }}
              >
                <input
                  type="email"
                  placeholder="Enter your work email"
                  className="flex-1 bg-transparent border-none text-white text-sm outline-none px-4 py-2 placeholder:text-white/30"
                  style={F.body}
                  {...register("email", {
                    required: "Work email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Please enter a valid work email address",
                    },
                  })}
                />
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-[#0066CC] hover:bg-[#0071E3] text-white text-sm font-semibold transition-all duration-150 active:scale-[0.95] flex items-center gap-1.5 cursor-pointer"
                  style={F.heading}
                >
                  Notify Me
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              {errors.email && (
                <p className="mt-2 text-left pl-4 text-xs font-semibold text-rose-400" style={F.mono}>
                  {errors.email.message}
                </p>
              )}
            </form>
          ) : (
            <div
              style={{
                background: 'rgba(0,102,204,0.12)',
                border: '1px solid rgba(41,151,255,0.25)',
                borderRadius: '16px',
                padding: '16px 24px',
                color: '#2997FF',
                maxWidth: '400px',
              }}
              className="text-left w-full"
            >
              <p className="font-semibold text-sm" style={F.heading}>✓ Waitlist spot registered!</p>
              <p className="text-xs text-white/60 mt-1" style={F.body}>We will notify you on launch and guide your shop floor onboarding.</p>
            </div>
          )}

          {/* Fine print */}
          <p className="mt-4 text-white/40 text-[12px] pl-2" style={F.mono}>
            Free to join. No spam.
          </p>
        </div>

        {/* Right Column Stats & Steps Glass Panels */}
        <div className="lg:col-span-5 flex flex-col gap-5 pointer-events-auto w-full">
          {/* Glass Panel — Hero Stats */}
          <div
            className="text-left w-full"
            style={{
              background: 'rgba(255,255,255,0.07)',
              backdropFilter: 'blur(40px) saturate(200%) brightness(1.05)',
              WebkitBackdropFilter: 'blur(40px) saturate(200%) brightness(1.05)',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: '24px',
              padding: '40px',
              boxShadow: `
                0 2px 4px rgba(0,0,0,0.20),
                0 8px 32px rgba(0,0,0,0.30),
                0 32px 64px rgba(0,0,0,0.20),
                inset 0 1px 0 rgba(255,255,255,0.15),
                inset 0 -1px 0 rgba(0,0,0,0.20),
                inset 1px 0 0 rgba(255,255,255,0.08)
              `,
            }}
          >
            <p className="text-[11px] text-white/45 tracking-widest uppercase mb-4" style={F.mono}>
              Why MSMEs trust Fixara
            </p>

            <div className="flex flex-col">
              {[
                { v: "500+", l: "Verified Technicians" },
                { v: "15+", l: "Machine Categories" },
                { v: "< 4 hrs", l: "Average Dispatch Time" },
                { v: "100%", l: "Background Verified" },
              ].map((s, idx) => (
                <div
                  key={s.l}
                  className="flex items-center justify-between py-4 border-b border-white/[0.08] last:border-b-0"
                >
                  <p className="text-2xl font-bold text-white tracking-tight" style={F.heading}>
                    <CountUp value={s.v} />
                  </p>
                  <p className="text-[13px] text-white/45 uppercase text-right" style={F.mono}>
                    {s.l}
                  </p>
                </div>
              ))}
            </div>

            {/* Dispatch info chip */}
            <div
              className="w-full flex items-center gap-2"
              style={{
                background: 'rgba(0,102,204,0.15)',
                border: '1px solid rgba(41,151,255,0.30)',
                borderRadius: '10px',
                padding: '12px 16px',
                color: '#2997FF',
                fontSize: '13px',
                fontFamily: "var(--font-ibm-plex-mono), monospace",
                marginTop: '20px',
              }}
            >
              <Wrench className="w-4 h-4 flex-shrink-0 animate-pulse" />
              <span>Dispatch target: under 4 hours</span>
            </div>
          </div>

          {/* Glass Steps Card */}
          <div
            className="w-full text-left"
            style={{
              background: 'rgba(255,255,255,0.05)',
              backdropFilter: 'blur(24px) saturate(180%)',
              WebkitBackdropFilter: 'blur(24px) saturate(180%)',
              border: '1px solid rgba(255,255,255,0.10)',
              borderRadius: '18px',
              padding: '24px',
              boxShadow: `
                0 2px 8px rgba(0,0,0,0.20),
                0 8px 24px rgba(0,0,0,0.15),
                inset 0 1px 0 rgba(255,255,255,0.08)
              `,
            }}
          >
            <div className="flex flex-col gap-4 relative pl-6">
              {/* Vertical Dashed Line */}
              <div className="absolute left-[3.5px] top-1.5 bottom-1.5 w-[1px] border-l border-dashed border-white/20" />

              {[
                "Post your requirement",
                "We match the right technician",
                "Pay after job is done",
              ].map((step, idx) => (
                <div key={idx} className="flex items-center gap-3 relative">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#0066CC] absolute -left-[27px] z-10 block" />
                  <p className="text-white/70 text-[13px]" style={F.body}>
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Down Bouncy Chevron */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[2] text-white/30 animate-bounce pointer-events-none">
        <ChevronDown className="w-5 h-5" />
      </div>
    </section>
  )
}
