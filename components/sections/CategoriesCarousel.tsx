'use client'

import React from "react"
import { Carousel } from "@/components/ui/apple-cards-carousel"

const F = {
  heading: { fontFamily: "var(--font-space-grotesk), sans-serif" },
  mono:    { fontFamily: "var(--font-ibm-plex-mono), monospace" },
  body:    { fontFamily: "var(--font-inter), sans-serif" },
}

interface CategoryDetailProps {
  description: string
  skills: string[]
}

const CategoryDetail = ({ description, skills }: CategoryDetailProps) => (
  <div
    style={{
      background: 'rgba(10,10,10,0.95)',
      padding: '32px 48px',
      borderRadius: '0 0 32px 32px',
    }}
    className="border-t border-white/5"
  >
    <p
      style={{
        color: 'rgba(255,255,255,0.65)',
        fontSize: '17px',
        fontFamily: 'Inter, sans-serif',
        lineHeight: '1.6',
        marginBottom: '24px',
        maxWidth: '640px',
      }}
      className="mx-auto text-left"
    >
      {description}
    </p>
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
        gap: '12px',
        maxWidth: '640px',
      }}
      className="mx-auto text-left"
    >
      {skills.map((skill) => (
        <div
          key={skill}
          style={{
            background: 'rgba(255,255,255,0.07)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: '12px',
            padding: '12px 16px',
            color: 'rgba(255,255,255,0.80)',
            fontSize: '14px',
            fontFamily: 'Inter, sans-serif',
            fontWeight: '500',
          }}
        >
          {skill}
        </div>
      ))}
    </div>
  </div>
)

const categoriesDataList = [
  {
    category: 'Precision Engineering',
    title: 'CNC & Precision Machines',
    src: 'https://images.unsplash.com/photo-1565793979728-5571e4b6b3a8?q=80&w=800',
    description: 'Expert technicians for CNC machining centres, lathes, and milling machines.',
    skills: ['CNC Lathe Repair','VMC Maintenance','HMC Servicing','Spindle Repair','Ball Screw Replacement','Controller Faults'],
  },
  {
    category: 'Electrical',
    title: 'Electrical & Wiring',
    src: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800',
    description: 'Motor rewinds to PLC faults — every industrial electrical requirement.',
    skills: ['Motor Rewinding','Panel Wiring','PLC Programming','VFD Faults','Transformer Repair','Industrial Lighting'],
  },
  {
    category: 'Hydraulics',
    title: 'Hydraulics & Pneumatics',
    src: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=800',
    description: 'Cylinder leaks, valve failures, compressor faults — restored fast.',
    skills: ['Cylinder Repair','Valve Replacement','Compressor Service','Hydraulic Pump','Pressure Testing','Pneumatic Lines'],
  },
  {
    category: 'Fabrication',
    title: 'Welding & Fabrication',
    src: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800',
    description: 'Certified welders for MIG, TIG, arc, and structural fabrication.',
    skills: ['MIG Welding','TIG Welding','Arc Welding','Structural Fabrication','Sheet Metal Work','Gas Cutting'],
  },
  {
    category: 'Material Handling',
    title: 'Conveyors & Hoists',
    src: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800',
    description: 'Keep your material flow uninterrupted.',
    skills: ['Belt Conveyor Repair','Chain Conveyor','EOT Crane Service','Forklift Repair','Hoist Maintenance','Pallet Racking'],
  },
  {
    category: 'Food Processing',
    title: 'Food Processing Equipment',
    src: 'https://images.unsplash.com/photo-1565891741441-64926e441838?q=80&w=800',
    description: 'Hygiene-certified technicians for food manufacturing units.',
    skills: ['Mixer Repair','Filling Machines','Packaging Lines','Cold Storage','Conveyor Belts','Sealing Machines'],
  },
  {
    category: 'Textile',
    title: 'Textile Machinery',
    src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800',
    description: 'Specialists in loom repair and textile plant maintenance.',
    skills: ['Loom Repair','Knitting Frames','Winding Machines','Warping Machines','Dyeing Equipment','Stenter Repair'],
  },
  {
    category: 'General',
    title: 'General Maintenance',
    src: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=800',
    description: 'Plumbing, civil, carpentry for your manufacturing facility.',
    skills: ['Industrial Plumbing','Civil Repairs','Carpentry','Painting','False Ceiling','General Upkeep'],
  },
  {
    category: 'Compressors',
    title: 'Air Compressors & Pumps',
    src: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=800',
    description: 'Screw compressors, reciprocating compressors, vacuum pumps.',
    skills: ['Screw Compressor','Reciprocating Pump','Vacuum Pump','Air Dryer','Pressure Valve','Blower Repair'],
  },
  {
    category: 'Refrigeration',
    title: 'Industrial Refrigeration',
    src: 'https://images.unsplash.com/photo-1581092160562-40aa08e9e2d3?q=80&w=800',
    description: 'Cold room maintenance, chiller servicing, industrial HVAC.',
    skills: ['Cold Room Repair','Chiller Service','HVAC Maintenance','Refrigerant Refill','Condenser Cleaning','Thermostat Faults'],
  },
  {
    category: 'Instrumentation',
    title: 'Instrumentation & Control',
    src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800',
    description: 'Calibration and repair of industrial sensors and control systems.',
    skills: ['Sensor Calibration','Flow Meter Repair','Pressure Gauges','SCADA Faults','DCS Systems','HMI Repair'],
  },
  {
    category: 'Pumps',
    title: 'Pumps & Industrial Piping',
    src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800',
    description: 'Pump repairs, pipe laying, and industrial plumbing.',
    skills: ['Centrifugal Pumps','Submersible Pumps','Pipe Fitting','Valve Replacement','Pipeline Testing','Water Treatment'],
  },
  {
    category: 'Generators',
    title: 'Generators & DG Sets',
    src: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=800',
    description: 'Diesel generator servicing and power backup maintenance.',
    skills: ['DG Set Service','AMF Panel','AVR Repair','Alternator Winding','Fuel System','Load Testing'],
  },
  {
    category: 'Automation',
    title: 'Robotics & Automation',
    src: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=800',
    description: 'Industrial robots, servo drives, and automated assembly systems.',
    skills: ['Robot Programming','Servo Drive Repair','Conveyor Automation','Vision Systems','End Effector Repair','Safety Systems'],
  },
  {
    category: 'Safety',
    title: 'Fire & Safety Systems',
    src: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=800',
    description: 'Fire detection, suppression, and industrial safety systems.',
    skills: ['Fire Detection','Sprinkler Systems','Emergency Lighting','Gas Detection','Safety Audits','Fire Suppression'],
  },
]

export function CategoriesCarousel() {
  const items = categoriesDataList.map((item) => ({
    category: item.category,
    title: item.title,
    src: item.src,
    content: <CategoryDetail description={item.description} skills={item.skills} />,
  }))

  return (
    <section className="py-32 px-6 md:px-16 bg-[#060606] border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto relative">
        <div className="max-w-xl mb-16 text-left">
          <p className="text-[11px] text-[#2997FF] tracking-widest uppercase mb-4 font-semibold" style={F.mono}>
            02 — Categories
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-[1.1] mb-5" style={F.heading}>
            Every machine. Every trade.
          </h2>
          <p className="text-[#888888] text-[17px] leading-[1.47]" style={F.body}>
            15+ machine categories. One platform. From CNC to compressors, we cover the full floor. Tap any category to see the skills we dispatch.
          </p>
        </div>

        <Carousel items={items} />
      </div>
    </section>
  )
}
