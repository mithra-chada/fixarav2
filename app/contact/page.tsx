'use client'

import { useState } from "react"
import { useForm } from "react-hook-form"
import { motion } from "framer-motion"
import { SubNav } from "@/components/ui/SubNav"
import { Building, Wrench, Handshake } from "lucide-react"

const F = {
  heading: { fontFamily: "var(--font-space-grotesk), sans-serif" },
  mono:    { fontFamily: "var(--font-ibm-plex-mono), monospace" },
  body:    { fontFamily: "var(--font-inter), sans-serif" },
}

interface ContactOptionCardProps {
  icon: React.ReactNode
  label: string
  email: string
  body: string
}

function ContactOptionCard({ icon, label, email, body }: ContactOptionCardProps) {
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
      className="text-left flex flex-col items-start gap-4 w-full"
    >
      <div className="mb-1">{icon}</div>
      <p style={{ color: '#2997FF', fontSize: '11px', fontWeight: '600', letterSpacing: '0.3em', textTransform: 'uppercase', ...F.mono }}>
        {label}
      </p>
      
      {/* Email Badge Chip */}
      <span
        style={{
          background: 'rgba(0,102,204,0.15)',
          border: '1px solid rgba(0,102,204,0.35)',
          borderRadius: '9999px',
          padding: '4px 12px',
          color: '#2997FF',
          fontSize: '12px',
          fontWeight: '600',
        }}
      >
        {email}
      </span>

      <p className="text-white/60 text-sm leading-relaxed" style={F.body}>
        {body}
      </p>

      <a href={`mailto:${email}`} className="text-sm font-semibold text-[#2997FF] hover:underline" style={F.mono}>
        Send a message &rarr;
      </a>
    </div>
  )
}

interface ContactInputs {
  name: string
  email: string
  subject: string
  message: string
}

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInputs>()

  const onSubmit = (data: ContactInputs) => {
    console.log("Contact Message Data Submitted:", data)
    setIsSubmitted(true)
  }

  const handleReset = () => {
    reset()
    setIsSubmitted(false)
  }

  const heroWords = "Let's talk.".split(" ")

  return (
    <div className="w-full text-white bg-[#030303] overflow-x-hidden pt-16" style={F.body}>
      {/* Sub Nav */}
      <SubNav title="Contact" ctaLabel="" />

      {/* Hero Block (bg #030303) */}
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
              maxWidth: '760px',
              width: '100%',
            }}
            className="text-center"
          >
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
            <p className="text-[#cccccc] text-[18px] md:text-[20px] leading-relaxed mx-auto max-w-xl" style={F.body}>
              Whether you are an MSME looking to get started, a technician ready to apply, or a partner with a proposal — we would like to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Options Block (bg #060606) */}
      <section className="py-32 px-6 md:px-16 bg-[#060606] border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ContactOptionCard
              icon={<Building className="w-8 h-8 text-[#2997FF]" strokeWidth={1.5} />}
              label="For MSMEs"
              email="hello@fixara.in"
              body="Join the waitlist or ask about pricing."
            />
            <ContactOptionCard
              icon={<Wrench className="w-8 h-8 text-[#2997FF]" strokeWidth={1.5} />}
              label="For Technicians"
              email="apply@fixara.in"
              body="Apply or ask about onboarding."
            />
            <ContactOptionCard
              icon={<Handshake className="w-8 h-8 text-[#2997FF]" strokeWidth={1.5} />}
              label="For Partnerships"
              email="partners@fixara.in"
              body="Enterprise, OEM, or investor enquiries."
            />
          </div>
        </div>
      </section>

      {/* Contact Form Section (bg #030303) */}
      <section className="py-32 px-6 md:px-16 bg-[#030303] border-t border-white/[0.06]">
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
              Get in touch
            </h2>
            <p className="text-[#cccccc] text-[17px] leading-[1.47] mb-10 max-w-md mx-auto" style={F.body}>
              Fill in the form below and a member of our team will get back to you within 24 hours.
            </p>

            {!isSubmitted ? (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 text-left">
                {/* Name */}
                <div>
                  <label className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-widest pl-1" style={F.mono}>
                    Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your name"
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
                    {...register("name", { required: "Name is required" })}
                  />
                  {errors.name && (
                    <p className="mt-2 pl-4 text-xs font-semibold text-rose-400" style={F.mono}>
                      {errors.name.message}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-widest pl-1" style={F.mono}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="you@company.com"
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
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Please enter a valid email address",
                      },
                    })}
                  />
                  {errors.email && (
                    <p className="mt-2 pl-4 text-xs font-semibold text-rose-400" style={F.mono}>
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-widest pl-1" style={F.mono}>
                    Subject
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
                      WebkitAppearance: "none",
                    }}
                    {...register("subject", { required: "Subject is required" })}
                  >
                    <option value="" disabled className="bg-[#0a0a0a] text-white/30">Select enquiry subject</option>
                    <option value="MSME Enquiry" className="bg-[#0a0a0a]">MSME Enquiry</option>
                    <option value="Technician Application" className="bg-[#0a0a0a]">Technician Application</option>
                    <option value="Partnership" className="bg-[#0a0a0a]">Partnership</option>
                    <option value="Other" className="bg-[#0a0a0a]">Other</option>
                  </select>
                  {errors.subject && (
                    <p className="mt-2 pl-4 text-xs font-semibold text-rose-400" style={F.mono}>
                      {errors.subject.message}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-widest pl-1" style={F.mono}>
                    Message
                  </label>
                  <textarea
                    placeholder="Enter your message details here..."
                    className="w-full focus:outline-none transition-all duration-200 border border-white/12 focus:border-[rgba(0,102,204,0.50)] focus:ring-[3px] focus:ring-[rgba(0,102,204,0.15)]"
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      backdropFilter: 'blur(8px)',
                      WebkitBackdropFilter: 'blur(8px)',
                      borderRadius: '18px',
                      minHeight: '140px',
                      color: '#ffffff',
                      resize: 'none',
                      padding: '16px 20px',
                      fontSize: '14px',
                      fontFamily: "var(--font-inter), sans-serif",
                    }}
                    {...register("message", { required: "Message content is required" })}
                  />
                  {errors.message && (
                    <p className="mt-2 pl-4 text-xs font-semibold text-rose-400" style={F.mono}>
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full text-center px-6 py-3 rounded-full bg-[#0066CC] hover:bg-[#0071E3] text-white text-sm font-semibold transition-all duration-150 active:scale-[0.95] cursor-pointer"
                  style={F.heading}
                >
                  Send Message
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
                  Message Sent!
                </p>
                <p className="text-sm text-white/70 max-w-sm" style={F.body}>
                  Thank you. A member of our support team will get back to you within 24 hours.
                </p>
                <button
                  onClick={handleReset}
                  className="text-sm underline cursor-pointer text-[#2997FF]"
                  style={F.mono}
                >
                  Send another message
                </button>
              </div>
            )}
          </div>

        </div>
      </section>
    </div>
  )
}
