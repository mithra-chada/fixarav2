'use client'

import { useState } from "react"
import { useForm } from "react-hook-form"
import { Wrench, ArrowRight } from "lucide-react"

const F = {
  heading: { fontFamily: "var(--font-space-grotesk), sans-serif" },
  mono:    { fontFamily: "var(--font-ibm-plex-mono), monospace" },
  body:    { fontFamily: "var(--font-inter), sans-serif" },
}

interface WaitlistInputs {
  email: string
}

export function WaitlistCTA() {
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

  return (
    <section id="waitlist" className="py-32 px-6 md:px-16 bg-[#060606] border-t border-white/[0.06] relative overflow-hidden">
      
      {/* Action Blue Glow Orb */}
      <div
        style={{
          width: '160px',
          height: '160px',
          borderRadius: '9999px',
          background: 'rgba(0,102,204,0.12)',
          filter: 'blur(64px)',
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%,-50%)',
          pointerEvents: 'none',
        }}
      />

      <div className="max-w-2xl mx-auto text-center relative z-10">
        
        {/* Wrench Icon Badge */}
        <div className="relative mb-10 flex justify-center">
          <div
            className="relative w-16 h-16 rounded-2xl border border-white/[0.08] bg-[#0a0a0a] flex items-center justify-center shadow-lg"
          >
            <Wrench className="w-7 h-7 text-[#2997FF]" strokeWidth={1.5} />
          </div>
        </div>

        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-[1.1]" style={F.heading}>
          Your waitlist spot is open.
        </h2>
        
        <p className="text-[#888888] text-[17px] mb-10 max-w-md mx-auto leading-relaxed" style={F.body}>
          We&apos;re onboarding MSME manufacturers and technicians in Hyderabad. Apply now and get direct onboarding support from the Fixara team.
        </p>

        {!isSubmitted ? (
          <form onSubmit={handleSubmit(onSubmit)} className="max-w-md mx-auto flex flex-col gap-2">
            <div className="flex flex-col sm:flex-row gap-3 w-full">
              <input
                type="email"
                placeholder="you@company.com"
                className="flex-1 transition-all duration-200 focus:outline-none border border-white/10 focus:border-[rgba(0,102,204,0.50)] focus:ring-[3px] focus:ring-[rgba(0,102,204,0.15)]"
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
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Please enter a valid email address",
                  },
                })}
              />
              
              <button
                type="submit"
                className="group px-6 py-3 rounded-full bg-[#0066CC] hover:bg-[#0071E3] text-white text-sm font-semibold transition-all duration-150 active:scale-[0.95] flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                style={F.heading}
              >
                Join the Waitlist
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-150" />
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
              padding: '20px 24px',
              color: '#2997FF',
              maxWidth: '448px',
            }}
            className="mx-auto text-center"
          >
            <p className="font-semibold text-sm" style={F.heading}>✓ Waitlist spot registered!</p>
            <p className="text-xs text-white/60 mt-1" style={F.body}>Thank you. Our Hyderabad onboarding team will contact you shortly.</p>
          </div>
        )}

        <p className="mt-5 text-[#555555] text-xs" style={F.mono}>
          No spam. Unsubscribe anytime. Free to join.
        </p>

      </div>
    </section>
  )
}
