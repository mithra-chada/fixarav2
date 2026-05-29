'use client'

import { HeroSection } from "@/components/sections/HeroSection"
import { TrustBar } from "@/components/sections/TrustBar"
import { HowItWorksCarousel } from "@/components/sections/HowItWorksCarousel"
import { CategoriesCarousel } from "@/components/sections/CategoriesCarousel"
import { WhyUs } from "@/components/sections/WhyUs"
import { ProfessionalsTeaser } from "@/components/sections/ProfessionalsTeaser"
import { WaitlistCTA } from "@/components/sections/WaitlistCTA"

const F = {
  body: { fontFamily: "var(--font-inter), sans-serif" },
}

export default function Home() {
  return (
    <div className="w-full text-white overflow-x-hidden bg-[#030303]" style={F.body}>
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Trust Bar Metrics Section */}
      <TrustBar />

      {/* 3. How It Works Carousel */}
      <HowItWorksCarousel />

      {/* 4. Service Categories Carousel */}
      <CategoriesCarousel />

      {/* 5. Why Us Benefits Cards Section */}
      <WhyUs />

      {/* 6. Professionals Teaser Block */}
      <ProfessionalsTeaser />

      {/* 7. Waitlist CTA and Email Form */}
      <WaitlistCTA />
    </div>
  )
}
