'use client'

import { useState } from "react"
import { useForm } from "react-hook-form"
import { motion } from "framer-motion"
import { SubNav } from "@/components/ui/SubNav"
import { Briefcase, Star, Wallet, Wrench } from "lucide-react"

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

interface StepCardProps {
  badge: string
  title: string
  body: string
}

function StepCard({ badge, title, body }: StepCardProps) {
  return (
    <div
      style={{
        background: 'rgba(255,255,255,0.07)',
        backdropFilter: 'blur(28px) saturate(180%)',
        WebkitBackdropFilter: 'blur(28px) saturate(180%)',
        border: '1px solid rgba(255,255,255,0.13)',
        borderRadius: '18px',
        padding: '32px',
        boxShadow: `
          0 4px 16px rgba(0,0,0,0.30),
          0 16px 40px rgba(0,0,0,0.20),
          inset 0 1px 0 rgba(255,255,255,0.10)
        `,
      }}
      className="text-left flex flex-col items-start gap-4"
    >
      {/* Step Number Badge */}
      <span
        style={{
          background: 'rgba(0,102,204,0.18)',
          border: '1px solid rgba(41,151,255,0.35)',
          borderRadius: '9999px',
          padding: '4px 14px',
          color: '#2997FF',
          fontSize: '12px',
          fontWeight: '600',
          fontFamily: 'var(--font-ibm-plex-mono), monospace',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
        }}
      >
        {badge}
      </span>

      <div>
        <h3 className="text-white text-[17px] font-semibold mb-2" style={F.heading}>
          {title}
        </h3>
        <p className="text-[#cccccc] text-[17px] leading-[1.47]" style={F.body}>
          {body}
        </p>
      </div>
    </div>
  )
}

interface ApplicationInputs {
  fullName: string
  mobileNumber: string
  skillTrade: string
  experience: string
}

export default function ForProfessionals() {
  const [isSubmitted, setIsSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ApplicationInputs>()

  const onSubmit = (data: ApplicationInputs) => {
    console.log("Technician Application Data:", data)
    setIsSubmitted(true)
  }

  const handleReset = () => {
    reset()
    setIsSubmitted(false)
  }

  const heroWords = "Your skills. Real jobs. Steady income.".split(" ")

  return (
    <div className="w-full text-white bg-[#030303] overflow-x-hidden pt-16" style={F.body}>
      {/* Sub Nav */}
      <SubNav title="For Professionals" ctaLabel="Apply Now" ctaHref="#apply" />

      {/* Hero Section (bg #030303) */}
      <section className="relative py-32 px-6 md:px-16 overflow-hidden">
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_80%_60%_at_50%_60%,transparent_30%,#030303_100%)]" />

        <div className="max-w-6xl mx-auto flex justify-center relative z-10">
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
              maxWidth: '800px',
              width: '100%',
            }}
            className="text-center flex flex-col items-center"
          >
            {/* Glass Eyebrow */}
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
              For Technicians
            </div>

            {/* Headline */}
            <h1
              className="text-5xl md:text-[56px] font-bold tracking-[-0.03em] leading-tight mb-6 text-white"
              style={F.heading}
            >
              {heroWords.map((word, idx) => (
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
            <p className="text-[#cccccc] text-[18px] md:text-[20px] leading-relaxed mx-auto max-w-xl mb-10" style={F.body}>
              Fixara connects verified industrial technicians with MSME manufacturers who need your exact expertise. No cold calls. No middlemen. Just matched work.
            </p>

            <a
              href="#apply"
              className="px-7 py-3.5 rounded-full bg-[#0066CC] hover:bg-[#0071E3] text-white text-sm font-semibold transition-all duration-150 active:scale-[0.95] inline-block cursor-pointer"
              style={F.heading}
            >
              Apply as a Technician
            </a>
          </div>
        </div>
      </section>

      {/* Benefits Block (bg #060606) */}
      <section className="py-32 px-6 md:px-16 bg-[#060606] border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <GlassCard
              icon={<Briefcase className="w-8 h-8 text-[#2997FF]" strokeWidth={1.5} />}
              title="Get Matched to Real Jobs"
              body="No cold-calling factory owners. Fixara sends you job requests that match your skill set and preferred location in Hyderabad."
            />
            <GlassCard
              icon={<Star className="w-8 h-8 text-[#2997FF]" strokeWidth={1.5} />}
              title="Build Your Reputation"
              body="Every completed job earns you a verified rating from the MSME client. A strong profile means more jobs and better rates."
            />
            <GlassCard
              icon={<Wallet className="w-8 h-8 text-[#2997FF]" strokeWidth={1.5} />}
              title="Transparent Earnings"
              body="See the job value before you accept. No hidden cuts. Earnings settled within 24 hours of job completion."
            />
          </div>
        </div>
      </section>

      {/* Onboarding Steps Block (bg #030303) */}
      <section className="py-32 px-6 md:px-16 bg-[#030303] border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-xl mb-20 text-left">
            <p className="text-[11px] text-[#2997FF] tracking-widest uppercase mb-4 font-semibold" style={F.mono}>
              03 — Onboarding
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-[1.1] mb-5" style={F.heading}>
              Up and running in 48 hours.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StepCard
              badge="01"
              title="Apply Online"
              body="Fill in your skill areas, machine expertise, and upload your ID. Takes under 10 minutes."
            />
            <StepCard
              badge="02"
              title="Skill Verification"
              body="Our team reviews your application and may conduct a short remote or in-person skills check."
            />
            <StepCard
              badge="03"
              title="Start Getting Jobs"
              body="Once verified, your profile goes live and job matches start arriving on your app."
            />
          </div>
        </div>
      </section>

      {/* Application Form Section (bg #060606) */}
      <section id="apply" className="py-32 px-6 md:px-16 bg-[#060606] border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto flex justify-center">
          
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
              maxWidth: '640px',
              width: '100%',
            }}
            className="text-center"
          >
            <h2 className="text-4xl font-bold text-white mb-4" style={F.heading}>
              Ready to join?
            </h2>
            <p className="text-[#cccccc] text-[17px] leading-[1.47] mb-10 max-w-md mx-auto" style={F.body}>
              Applications are open for Hyderabad-based technicians. Fill in the form below and our onboarding team will reach out within 48 hours.
            </p>

            {!isSubmitted ? (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 text-left">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-widest pl-1" style={F.mono}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full focus:outline-none transition-all duration-200 border border-white/12 focus:border-[rgba(0,102,204,0.50)] focus:ring-[3px] focus:ring-[rgba(0,102,204,0.15)]"
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      backdropFilter: 'blur(8px)',
                      WebkitBackdropFilter: 'blur(8px)',
                      borderRadius: '9999px',
                      height: '48px',
                      padding: '0 20px',
                      color: '#ffffff',
                      fontSize: '14px',
                      fontFamily: "var(--font-inter), sans-serif",
                    }}
                    {...register("fullName", { required: "Full name is required" })}
                  />
                  {errors.fullName && (
                    <p className="mt-2 pl-4 text-xs font-semibold text-rose-400" style={F.mono}>
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                {/* Mobile Number */}
                <div>
                  <label className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-widest pl-1" style={F.mono}>
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    placeholder="Enter your 10-digit number"
                    className="w-full focus:outline-none transition-all duration-200 border border-white/12 focus:border-[rgba(0,102,204,0.50)] focus:ring-[3px] focus:ring-[rgba(0,102,204,0.15)]"
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      backdropFilter: 'blur(8px)',
                      WebkitBackdropFilter: 'blur(8px)',
                      borderRadius: '9999px',
                      height: '48px',
                      padding: '0 20px',
                      color: '#ffffff',
                      fontSize: '14px',
                      fontFamily: "var(--font-inter), sans-serif",
                    }}
                    {...register("mobileNumber", {
                      required: "Mobile number is required",
                      pattern: {
                        value: /^[0-9]{10}$/,
                        message: "Please enter a valid 10-digit mobile number",
                      },
                    })}
                  />
                  {errors.mobileNumber && (
                    <p className="mt-2 pl-4 text-xs font-semibold text-rose-400" style={F.mono}>
                      {errors.mobileNumber.message}
                    </p>
                  )}
                </div>

                {/* Primary Skill */}
                <div>
                  <label className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-widest pl-1" style={F.mono}>
                    Primary Skill / Trade
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. CNC Repair, PLC Programming"
                    className="w-full focus:outline-none transition-all duration-200 border border-white/12 focus:border-[rgba(0,102,204,0.50)] focus:ring-[3px] focus:ring-[rgba(0,102,204,0.15)]"
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      backdropFilter: 'blur(8px)',
                      WebkitBackdropFilter: 'blur(8px)',
                      borderRadius: '9999px',
                      height: '48px',
                      padding: '0 20px',
                      color: '#ffffff',
                      fontSize: '14px',
                      fontFamily: "var(--font-inter), sans-serif",
                    }}
                    {...register("skillTrade", { required: "Primary skill/trade is required" })}
                  />
                  {errors.skillTrade && (
                    <p className="mt-2 pl-4 text-xs font-semibold text-rose-400" style={F.mono}>
                      {errors.skillTrade.message}
                    </p>
                  )}
                </div>

                {/* Years of Experience */}
                <div>
                  <label className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-widest pl-1" style={F.mono}>
                    Years of Experience
                  </label>
                  <select
                    className="w-full focus:outline-none transition-all duration-200 border border-white/12 focus:border-[rgba(0,102,204,0.50)] focus:ring-[3px] focus:ring-[rgba(0,102,204,0.15)]"
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      backdropFilter: 'blur(8px)',
                      WebkitBackdropFilter: 'blur(8px)',
                      borderRadius: '9999px',
                      height: '48px',
                      padding: '0 20px',
                      color: '#ffffff',
                      fontSize: '14px',
                      fontFamily: "var(--font-inter), sans-serif",
                      WebkitAppearance: "none", // remove default arrow
                    }}
                    {...register("experience", { required: "Experience tier is required" })}
                  >
                    <option value="" disabled className="bg-[#0a0a0a] text-white/30">Select experience tier</option>
                    <option value="0–2" className="bg-[#0a0a0a]">0–2 Years</option>
                    <option value="3–5" className="bg-[#0a0a0a]">3–5 Years</option>
                    <option value="6–10" className="bg-[#0a0a0a]">6–10 Years</option>
                    <option value="10+" className="bg-[#0a0a0a]">10+ Years</option>
                  </select>
                  {errors.experience && (
                    <p className="mt-2 pl-4 text-xs font-semibold text-rose-400" style={F.mono}>
                      {errors.experience.message}
                    </p>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full text-center px-6 py-3 rounded-full bg-[#0066CC] hover:bg-[#0071E3] text-white text-sm font-semibold transition-all duration-150 active:scale-[0.95] cursor-pointer"
                  style={F.heading}
                >
                  Submit Application
                </button>
              </form>
            ) : (
              <div
                style={{
                  background: 'rgba(0,102,204,0.12)',
                  border: '1px solid rgba(41,151,255,0.25)',
                  borderRadius: '16px',
                  padding: '24px',
                  color: '#2997FF',
                  textAlign: 'center',
                }}
                className="w-full flex flex-col items-center gap-3"
              >
                <p className="text-xl font-bold" style={F.heading}>
                  Application Submitted!
                </p>
                <p className="text-sm text-white/70 max-w-sm" style={F.body}>
                  Our onboarding team will review your details and reach out within 48 hours.
                </p>
                <button
                  onClick={handleReset}
                  className="text-sm underline cursor-pointer text-[#2997FF]"
                  style={F.mono}
                >
                  Submit another application
                </button>
              </div>
            )}
          </div>

        </div>
      </section>
    </div>
  )
}
