'use client'

import { useState } from "react"
import { SplineScene } from "@/components/ui/splite"
import { Spotlight } from "@/components/ui/spotlight"
import { Card } from "@/components/ui/card"
import { Menu, MenuItem, HoveredLink } from "@/components/ui/navbar-menu"
import { LogoCloud } from "@/components/ui/logo-cloud-4"
import { cn } from "@/lib/utils"
import { Atom, Cpu, Zap, Globe, ArrowRight, ChevronDown, Shield, Layers } from "lucide-react"

/* ── design tokens ────────────────────────────────────────
   Space Grotesk  → headings
   IBM Plex Mono  → code / badges
   Inter          → body
   Accent         → #22d3ee (cyan)

   Contrast rules (all on #030303 / #060606):
     text-white        → primary   (headings, key numbers)
     text-[#ccc]       → secondary (body copy)
     text-[#888]       → muted     (captions, descriptions)
     text-[#555]       → very muted (labels, metadata)
     text-[#22d3ee]    → accent    (section numbers, icons)
──────────────────────────────────────────────────────── */

const F = {
  heading: { fontFamily: "var(--font-space-grotesk), sans-serif" },
  mono:    { fontFamily: "var(--font-ibm-plex-mono), monospace" },
  body:    { fontFamily: "var(--font-inter), sans-serif" },
}

const logos = [
  { src: "https://svgl.app/library/nvidia-wordmark-light.svg",         alt: "Nvidia"   },
  { src: "https://svgl.app/library/supabase_wordmark_light.svg",       alt: "Supabase" },
  { src: "https://svgl.app/library/openai_wordmark_light.svg",         alt: "OpenAI"   },
  { src: "https://svgl.app/library/turso-wordmark-light.svg",          alt: "Turso"    },
  { src: "https://svgl.app/library/vercel_wordmark.svg",               alt: "Vercel"   },
  { src: "https://svgl.app/library/github_wordmark_light.svg",         alt: "GitHub"   },
  { src: "https://svgl.app/library/claude-ai-wordmark-icon_light.svg", alt: "Claude"   },
  { src: "https://svgl.app/library/clerk-wordmark-light.svg",          alt: "Clerk"    },
]

/* ── Navbar ──────────────────────────────────────────── */
function GQICSNav() {
  const [active, setActive] = useState<string | null>(null)
  return (
    <div className="fixed top-5 inset-x-0 max-w-2xl mx-auto z-50 px-4">
      <Menu setActive={setActive}>
        <span className="text-[13px] font-bold tracking-widest uppercase text-white select-none" style={F.heading}>
          GQICS
        </span>

        <div className="flex items-center gap-1">
          {[
            {
              label: "Platform",
              links: ["Quantum Bridge", "Continuum Scheduler", "Error Correction", "Global Mesh"],
            },
            {
              label: "Research",
              links: ["Qubit Orchestration", "Continuum Theory", "Publications"],
            },
            {
              label: "Solutions",
              links: ["Enterprise", "Research Labs", "Government"],
            },
          ].map(({ label, links }) => (
            <MenuItem key={label} setActive={setActive} active={active} item={label}>
              <div className="flex flex-col min-w-[160px]">
                <p className="px-3 pt-1 pb-2 text-[11px] text-[#555] tracking-widest uppercase" style={F.mono}>
                  {label}
                </p>
                {links.map((l) => (
                  <HoveredLink key={l} href="#">{l}</HoveredLink>
                ))}
              </div>
            </MenuItem>
          ))}
        </div>

        <a
          href="#"
          className="text-[13px] px-4 py-1.5 rounded-full bg-white text-black font-semibold hover:bg-[#e5e5e5] transition-colors whitespace-nowrap"
          style={F.heading}
        >
          Get Access
        </a>
      </Menu>
    </div>
  )
}

/* ── Page ────────────────────────────────────────────── */
export default function Home() {
  return (
    <main className="min-h-screen bg-[#030303] text-white overflow-x-hidden" style={F.body}>

      <GQICSNav />

      {/* ════════════════════════
          HERO
      ════════════════════════ */}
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

        <Spotlight className="-top-60 left-1/2 -translate-x-1/2" fill="white" />

        {/* 3D Robot — full-viewport, gets all pointer events */}
        <div className="absolute inset-0 z-[1]">
          <SplineScene
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            className="w-full h-full"
          />
          {/* Soft vignettes so text is readable — pointer-events-none */}
          <div className="absolute inset-0 bg-linear-to-t from-[#030303] via-[#030303]/10 to-[#030303]/40 pointer-events-none" />
          <div className="absolute inset-0 bg-linear-to-r from-[#030303]/75 via-transparent to-[#030303]/75 pointer-events-none" />
        </div>

        {/* Hero text — sits above robot, transparent to pointer except buttons */}
        <div className="relative z-[2] flex flex-col items-center text-center px-8 py-10 max-w-2xl mx-auto pointer-events-none rounded-2xl"
          style={{ background: "radial-gradient(ellipse at center, rgba(3,3,3,0.7) 0%, transparent 80%)" }}
        >

          {/* Live badge */}
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-black/40 text-[#22d3ee] text-[11px] tracking-widest uppercase mb-6"
            style={F.mono}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee] inline-block animate-pulse" />
            Now in closed beta
          </div>

          {/* Headline — sized down from 9rem */}
          <h1
            className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-[1.0] mb-5"
            style={F.heading}
          >
            <span className="bg-clip-text text-transparent bg-linear-to-b from-white via-white to-[#888]">
              GQICS
            </span>
          </h1>

          {/* Sub-label */}
          <p className="text-white/70 text-xs tracking-[0.2em] uppercase mb-4" style={F.mono}>
            General Quantum Implementing Continuum Systems
          </p>

          {/* Value prop */}
          <p className="text-white/80 text-base md:text-lg max-w-md leading-relaxed mb-8">
            The infrastructure layer that bridges classical compute
            and quantum mechanics — in real time, at global scale.
          </p>

          {/* CTAs — re-enable pointer events */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pointer-events-auto">
            <button
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-black text-sm font-semibold hover:bg-[#e5e5e5] transition-colors cursor-pointer"
              style={F.heading}
            >
              Start building
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
            <button
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/10 text-[#aaa] text-sm hover:text-white hover:border-white/20 transition-all cursor-pointer"
              style={F.body}
            >
              Read the docs
            </button>
          </div>

          {/* Stats */}
          <div className="mt-10 flex items-center gap-10 border-t border-white/10 pt-6">
            {[
              { v: "1024+",  l: "Qubits"       },
              { v: "99.99%", l: "Uptime SLA"   },
              { v: "42",     l: "Global nodes" },
              { v: "<0.3ms", l: "Avg latency"  },
            ].map((s) => (
              <div key={s.l} className="text-center">
                <p className="text-xl font-bold text-white tabular-nums" style={F.heading}>{s.v}</p>
                <p className="text-[11px] text-white/50 mt-1 tracking-widest uppercase" style={F.mono}>{s.l}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[2] text-[#555] animate-bounce pointer-events-none">
          <ChevronDown className="w-5 h-5" />
        </div>
      </section>

      {/* ════════════════════════
          LOGO CLOUD
      ════════════════════════ */}
      <section className="border-t border-white/[0.06] py-14 bg-[#060606]">
        <p className="text-center text-[11px] text-[#555] tracking-[0.3em] uppercase mb-8" style={F.mono}>
          Trusted by teams at the world&apos;s most ambitious companies
        </p>
        <LogoCloud logos={logos} />
      </section>

      {/* ════════════════════════
          FEATURES
      ════════════════════════ */}
      <section className="py-32 px-6 md:px-16 bg-[#030303] border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto">

          <div className="max-w-xl mb-20">
            <p className="text-[11px] text-[#22d3ee] tracking-widest uppercase mb-4" style={F.mono}>
              01 — Platform
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-[1.1] mb-5" style={F.heading}>
              Everything you need<br />to go quantum.
            </h2>
            <p className="text-[#888] text-base leading-relaxed">
              GQICS is not a simulator. It&apos;s production-grade quantum
              infrastructure — built for teams shipping real products.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.06] border border-white/[0.06] rounded-2xl overflow-hidden">
            {[
              { icon: Atom,   title: "Qubit Orchestration",    accent: "text-[#22d3ee]", desc: "Manage 1024+ physical qubits with our error-correction layer. Stable, reproducible computation at scale."            },
              { icon: Zap,    title: "Zero Cold-Start",        accent: "text-[#a78bfa]", desc: "Sub-millisecond handoff between classical and quantum pipelines. Your workloads never wait for the system."           },
              { icon: Layers, title: "Continuum Fabric",       accent: "text-[#34d399]", desc: "A unified compute abstraction that lets classical code call quantum subroutines with one function call."              },
              { icon: Globe,  title: "Global Mesh",            accent: "text-[#fb923c]", desc: "42 quantum nodes distributed across 6 continents. Automatic failover. SLA-guaranteed availability."                  },
              { icon: Shield, title: "Post-Quantum Security",  accent: "text-[#f472b6]", desc: "All traffic encrypted with NIST-approved post-quantum cryptographic algorithms. Zero-knowledge by default."           },
              { icon: Cpu,    title: "Any Stack",              accent: "text-[#fbbf24]", desc: "REST, gRPC, Python SDK, TypeScript SDK. Plug into your existing stack in under 10 minutes."                          },
            ].map(({ icon: Icon, title, desc, accent }) => (
              <div key={title} className="group bg-[#030303] p-8 hover:bg-[#080808] transition-colors">
                <Icon className={cn("w-5 h-5 mb-5", accent)} />
                <h3 className="text-white text-[15px] font-semibold mb-2" style={F.heading}>{title}</h3>
                <p className="text-[#888] text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════
          MISSION / TERMINAL
      ════════════════════════ */}
      <section className="py-32 px-6 md:px-16 bg-[#060606] border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          <div>
            <p className="text-[11px] text-[#22d3ee] tracking-widest uppercase mb-4" style={F.mono}>
              02 — Mission
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-[1.1] mb-6" style={F.heading}>
              Quantum shouldn&apos;t<br />require a PhD.
            </h2>
            <p className="text-[#aaa] leading-relaxed text-base mb-5">
              We built GQICS because quantum computing had an integration
              problem, not a physics problem. Our continuum philosophy means
              you write normal code — our fabric handles the quantum layer.
            </p>
            <p className="text-[#666] leading-relaxed text-base mb-10">
              No new programming model. No rewrite. Drop in the SDK,
              annotate your hotspots, and watch your performance floor drop.
            </p>
            <button
              className="group inline-flex items-center gap-2 text-sm text-white font-semibold hover:text-[#22d3ee] transition-colors cursor-pointer"
              style={F.heading}
            >
              Read the whitepaper
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Terminal card */}
          <Card className="bg-[#0a0a0a] border-white/[0.08] p-0 overflow-hidden rounded-2xl">
            {/* macOS chrome */}
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/[0.06] bg-[#0d0d0d]">
              <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <span className="w-3 h-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 text-[11px] text-[#666] tracking-widest" style={F.mono}>
                gqics — quantum_bridge
              </span>
            </div>

            <div className="p-6 space-y-1.5 text-[13px]" style={F.mono}>
              <p>
                <span className="text-[#22d3ee]">$</span>{" "}
                <span className="text-[#aaa]">pip install gqics &amp;&amp; gqics init</span>
              </p>
              <p className="text-[#666]">▸ Checking hardware targets…</p>
              <p className="text-[#666]">▸ Pairing with nearest quantum node (Tokyo, 12ms)…</p>
              <p className="text-[#666]">▸ Calibrating 1024 qubits…</p>
              <p className="text-[#666]">▸ Loading continuum runtime v4.1.0…</p>
              <br />
              <p>
                <span className="text-[#22d3ee]">✓</span>{" "}
                <span className="text-[#aaa]">Ready. All systems nominal.</span>
              </p>
              <br />
              <p>
                <span className="text-[#22d3ee]">$</span>{" "}
                <span className="text-[#aaa]">gqics run ./my_workload.py --mode=continuum</span>
              </p>
              <p className="text-[#666]">▸ Classical pre-pass: 2.1ms</p>
              <p className="text-[#666]">▸ Quantum handoff: 0.3ms</p>
              <p className="text-[#666]">▸ Quantum execution: 8.4ms</p>
              <p className="text-[#666]">▸ Result synthesis: 0.2ms</p>
              <br />
              <p>
                <span className="text-[#22d3ee]">✓</span>{" "}
                <span className="text-white font-semibold">Done in 11ms. 94× faster than classical baseline.</span>
              </p>
              <p className="mt-2 text-[#22d3ee] animate-pulse">█</p>
            </div>
          </Card>
        </div>
      </section>

      {/* ════════════════════════
          TESTIMONIALS
      ════════════════════════ */}
      <section className="py-32 px-6 md:px-16 bg-[#030303] border-t border-white/[0.06]">
        <div className="max-w-5xl mx-auto">
          <p className="text-[11px] text-[#555] tracking-widest uppercase mb-14 text-center" style={F.mono}>
            What builders say
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { quote: "We cut simulation time from 6 hours to 4 minutes. GQICS is the real deal.", name: "Sarah K.", role: "CTO, DeepSim Labs" },
              { quote: "Dropped in the SDK on a Friday. Quantum-accelerated inference in prod by Monday.", name: "Marcus T.", role: "Staff Engineer, NeuroFab" },
              { quote: "Finally, quantum that doesn't need a dedicated physicist to maintain. Incredible DX.", name: "Priya M.", role: "Founder, LatticeLabs" },
            ].map(({ quote, name, role }) => (
              <Card
                key={name}
                className="bg-[#060606] border-white/[0.06] p-7 rounded-2xl text-left hover:border-white/[0.12] transition-colors"
              >
                <p className="text-[#aaa] text-[15px] leading-relaxed mb-6">&ldquo;{quote}&rdquo;</p>
                <div className="border-t border-white/[0.06] pt-5">
                  <p className="text-white text-sm font-semibold" style={F.heading}>{name}</p>
                  <p className="text-[#666] text-xs mt-1" style={F.mono}>{role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════
          CTA
      ════════════════════════ */}
      <section className="py-32 px-6 md:px-16 bg-[#060606] border-t border-white/[0.06]">
        <div className="max-w-2xl mx-auto text-center">

          {/* Cyan glow icon */}
          <div className="relative mb-10 flex justify-center">
            <div className="w-40 h-40 rounded-full bg-[#22d3ee]/10 blur-3xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
            <div className="relative w-16 h-16 rounded-2xl border border-white/[0.08] bg-[#0a0a0a] flex items-center justify-center">
              <Atom className="w-7 h-7 text-[#22d3ee]" />
            </div>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-[1.1]" style={F.heading}>
            Your waitlist spot is open.
          </h2>
          <p className="text-[#888] text-base mb-10 max-w-md mx-auto leading-relaxed">
            We&apos;re onboarding teams in batches. Apply now and get personal setup
            support from the GQICS engineering team.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="you@company.com"
              className="flex-1 px-4 py-3 rounded-full bg-white/[0.04] border border-white/[0.1] text-white placeholder:text-[#555] text-sm outline-none focus:border-[#22d3ee]/40 transition-colors"
              style={F.body}
            />
            <button
              className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-black text-sm font-semibold hover:bg-[#e5e5e5] transition-colors whitespace-nowrap cursor-pointer"
              style={F.heading}
            >
              Apply for access
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          <p className="mt-5 text-[#555] text-xs" style={F.mono}>
            No spam. Unsubscribe anytime. 847 teams already waiting.
          </p>
        </div>
      </section>

      {/* ════════════════════════
          FOOTER
      ════════════════════════ */}
      <footer className="border-t border-white/[0.06] px-6 md:px-16 py-12 bg-[#030303]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start justify-between gap-10">

          <div className="max-w-[220px]">
            <p className="text-sm font-bold text-white tracking-widest uppercase mb-3" style={F.heading}>GQICS</p>
            <p className="text-[13px] text-[#666] leading-relaxed" style={F.body}>
              General Quantum Implementing Continuum Systems
            </p>
          </div>

          {[
            { heading: "Product", links: ["Platform", "Research", "Changelog", "Status"] },
            { heading: "Company", links: ["About", "Blog", "Careers", "Press"] },
            { heading: "Legal",   links: ["Privacy", "Terms", "Security"] },
          ].map(({ heading, links }) => (
            <div key={heading}>
              <p className="text-[11px] text-[#555] tracking-widest uppercase mb-4" style={F.mono}>{heading}</p>
              <ul className="space-y-2.5">
                {links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-[14px] text-[#777] hover:text-white transition-colors" style={F.body}>{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-[12px] text-[#555]" style={F.mono}>
            © {new Date().getFullYear()} GQICS Inc. All rights reserved.
          </p>
          <p className="text-[12px] text-[#555]" style={F.mono}>
            Built for the post-classical era.
          </p>
        </div>
      </footer>

    </main>
  )
}
