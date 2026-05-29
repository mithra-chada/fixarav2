'use client'

import Link from "next/link"

interface SubNavProps {
  title: string
  ctaLabel?: string
  ctaHref?: string
}

export function SubNav({ title, ctaLabel = "Join Waitlist", ctaHref = "/#waitlist" }: SubNavProps) {
  return (
    <div
      className="sticky top-[84px] z-40 w-full h-[52px] px-6 md:px-16 flex items-center justify-between"
      style={{
        background: 'rgba(17,17,17,0.85)',
        backdropFilter: 'blur(24px) saturate(200%)',
        WebkitBackdropFilter: 'blur(24px) saturate(200%)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between">
        <h2 className="text-white text-[21px] font-semibold tracking-tight" style={{ fontFamily: "var(--font-inter), sans-serif" }}>
          {title}
        </h2>
        {ctaLabel && (
          <Link
            href={ctaHref}
            className="text-[13px] px-4 py-1.5 rounded-full bg-[#0066CC] text-white font-semibold hover:bg-[#0071E3] transition-colors whitespace-nowrap active:scale-[0.95] transition-transform duration-150"
            style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
          >
            {ctaLabel}
          </Link>
        )}
      </div>
    </div>
  )
}
