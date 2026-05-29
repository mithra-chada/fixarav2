'use client'

import Link from "next/link"

const F = {
  heading: { fontFamily: "var(--font-space-grotesk), sans-serif" },
  mono:    { fontFamily: "var(--font-ibm-plex-mono), monospace" },
  body:    { fontFamily: "var(--font-inter), sans-serif" },
}

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] px-6 md:px-16 py-12 bg-[#030303]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start justify-between gap-10">
        <div className="max-w-[220px]">
          <p className="text-sm font-bold text-white tracking-widest uppercase mb-3" style={F.heading}>
            FIXARA
          </p>
          <p className="text-[13px] text-[#666] leading-relaxed" style={F.body}>
            Industrial expertise, dispatched.
          </p>
        </div>

        {[
          {
            heading: "Platform",
            links: [
              { label: "How It Works", href: "/how-it-works" },
              { label: "Categories", href: "/categories" },
              { label: "Pricing", href: "/how-it-works#faq" },
              { label: "FAQ", href: "/how-it-works#faq" }
            ]
          },
          {
            heading: "Company",
            links: [
              { label: "About", href: "#" },
              { label: "Careers", href: "#" },
              { label: "Press", href: "#" },
              { label: "Blog", href: "#" }
            ]
          },
          {
            heading: "Connect",
            links: [
              { label: "Contact Us", href: "/contact" },
              { label: "Instagram", href: "#" },
              { label: "LinkedIn", href: "#" },
              { label: "Twitter / X", href: "#" }
            ]
          },
        ].map(({ heading, links }) => (
          <div key={heading}>
            <p className="text-[11px] text-[#555] tracking-widest uppercase mb-4" style={F.mono}>
              {heading}
            </p>
            <ul className="space-y-2.5">
              {links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-[14px] text-[#777] hover:text-white transition-colors" style={F.body}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="text-[12px] text-[#555]" style={F.mono}>
          © 2025 Fixara. All rights reserved.
        </p>
        <p className="text-[12px] text-[#555]" style={F.mono}>
          Privacy Policy · Terms of Service
        </p>
      </div>
    </footer>
  )
}
