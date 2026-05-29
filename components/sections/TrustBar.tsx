'use client'

import { useState, useEffect } from "react"

const F = {
  heading: { fontFamily: "var(--font-space-grotesk), sans-serif" },
  mono:    { fontFamily: "var(--font-ibm-plex-mono), monospace" },
  body:    { fontFamily: "var(--font-inter), sans-serif" },
}

function CountUp({ value }: { value: string }) {
  const [num, setNum] = useState(0)
  const match = value.match(/^(\D*)(\d+)(\D*)$/)
  const prefix = match ? match[1] : ""
  const target = match ? parseInt(match[2]) : 0
  const suffix = match ? match[3] : value

  useEffect(() => {
    if (!target) return
    let start = 0
    const duration = 1200
    const end = target
    const stepTime = Math.max(Math.floor(duration / end), 20)
    const increment = Math.ceil(end / 30)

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

export function TrustBar() {
  return (
    <section className="border-t border-white/[0.06] py-14 bg-[#060606] px-6 md:px-16">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
        {[
          { v: "500+",  l: "Verified Technicians" },
          { v: "15+",   l: "Machine Categories" },
          { v: "< 4 hrs", l: "Average Dispatch Time" },
          { v: "100%",  l: "Background Verified" },
        ].map((s) => (
          <div key={s.l} className="text-center w-full md:w-auto">
            <p className="text-4xl font-bold text-white tracking-tight" style={F.heading}>
              <CountUp value={s.v} />
            </p>
            <p className="text-[11px] text-[#2997FF] mt-2 tracking-widest uppercase font-semibold" style={F.mono}>
              {s.l}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
