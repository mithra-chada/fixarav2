'use client'

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { SubNav } from "@/components/ui/SubNav"
import { HowItWorksCarousel } from "@/components/sections/HowItWorksCarousel"
import { ChevronDown } from "lucide-react"

const F = {
  heading: { fontFamily: "var(--font-space-grotesk), sans-serif" },
  mono:    { fontFamily: "var(--font-ibm-plex-mono), monospace" },
  body:    { fontFamily: "var(--font-inter), sans-serif" },
}

interface FAQItemProps {
  question: string
  answer: string
}

function FAQItem({ question, answer }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border-b border-white/[0.08] py-5 text-left">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-left text-white text-[17px] font-semibold focus:outline-none cursor-pointer group"
        style={F.heading}
      >
        <span>{question}</span>
        <ChevronDown
          className="w-5 h-5 text-white/40 group-hover:text-white transition-transform duration-200"
          style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p
              className="text-[#cccccc] text-[17px] leading-[1.47] mt-3"
              style={F.body}
            >
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function HowItWorks() {
  const headlineWords = "From breakdown to back-running — in hours.".split(" ")

  const faqData = [
    {
      question: "How quickly can a technician arrive?",
      answer: "Our target dispatch time in Hyderabad is under 4 hours for standard requirements."
    },
    {
      question: "What machines do you cover?",
      answer: "15+ categories at launch — CNC, electrical, hydraulics, welding, food processing, textile, and more."
    },
    {
      question: "Is the technician background-verified?",
      answer: "Yes. Every technician on the platform passes a skill assessment and background check before being listed."
    },
    {
      question: "What does it cost?",
      answer: "Pricing is transparent and shown before you confirm. You pay only after the job is done."
    },
    {
      question: "Can I re-book the same technician?",
      answer: "After a completed job, you can request the same technician for future bookings."
    },
    {
      question: "What if the problem is not fixed?",
      answer: "We have a service guarantee. If the issue is not resolved, we send another technician at no extra cost."
    },
    {
      question: "How do I sign up?",
      answer: "Join the waitlist today. We will notify you when we launch and help you onboard."
    },
    {
      question: "I am a technician. How do I join?",
      answer: "Visit the For Professionals page and apply. Onboarding takes less than 48 hours."
    }
  ]

  return (
    <div className="w-full text-white bg-[#030303] pt-16" style={F.body}>
      {/* Shared Nav Bar is in App Layout */}
      
      {/* Sub Nav */}
      <SubNav title="How It Works" />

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
              Fixara is the fastest way for MSME manufacturers to find and book the right industrial technician, without calls, contracts, or guesswork.
            </p>
          </div>
        </div>
      </section>

      {/* Steps Carousel Block (bg #060606) */}
      <div className="bg-[#060606] relative">
        <HowItWorksCarousel />
      </div>

      {/* FAQ Accordion Block (bg #030303) */}
      <section className="py-32 px-6 md:px-16 bg-[#030303] border-t border-white/[0.06]">
        <div className="max-w-3xl mx-auto">
          <h2
            className="text-4xl md:text-5xl font-bold text-white mb-12 text-center"
            style={F.heading}
          >
            Questions we get asked.
          </h2>

          <div className="flex flex-col">
            {faqData.map((item, idx) => (
              <FAQItem key={idx} question={item.question} answer={item.answer} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
