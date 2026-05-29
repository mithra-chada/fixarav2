'use client'

import React, { useRef, useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface CardProps {
  category: string
  title: string
  src: string
  content: React.ReactNode
}

interface CarouselProps {
  items: CardProps[]
}

export function Carousel({ items }: CarouselProps) {
  const carouselRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  // Drag scroll state
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeftState, setScrollLeftState] = useState(0)

  const updateScrollState = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current
      setCanScrollLeft(scrollLeft > 10)
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10)
    }
  }

  const scrollLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -360, behavior: "smooth" })
    }
  }

  const scrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 360, behavior: "smooth" })
    }
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!carouselRef.current) return
    setIsDragging(true)
    setStartX(e.pageX - carouselRef.current.offsetLeft)
    setScrollLeftState(carouselRef.current.scrollLeft)
  }

  const handleMouseLeave = () => {
    setIsDragging(false)
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !carouselRef.current) return
    e.preventDefault()
    const x = e.pageX - carouselRef.current.offsetLeft
    const walk = (x - startX) * 1.5 // Drag speed multiplier
    carouselRef.current.scrollLeft = scrollLeftState - walk
  }

  const handleWheel = (e: React.WheelEvent) => {
    if (!carouselRef.current) return
    if (e.deltaY !== 0) {
      carouselRef.current.scrollLeft += e.deltaY * 0.8
    }
  }

  useEffect(() => {
    updateScrollState()
    const current = carouselRef.current
    if (current) {
      current.addEventListener("scroll", updateScrollState)
    }
    return () => {
      if (current) {
        current.removeEventListener("scroll", updateScrollState)
      }
    }
  }, [items])

  return (
    <div className="relative w-full overflow-hidden">
      {/* Left Glassy Overlay Arrow */}
      {canScrollLeft && (
        <button
          onClick={scrollLeft}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 transition-all duration-200 hover:scale-110 active:scale-95 flex items-center justify-center rounded-full border border-white/15 bg-[#0a0a0a]/65 backdrop-blur-md shadow-2xl hover:bg-[#0a0a0a]/85 w-12 h-12 text-white cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6" strokeWidth={2} />
        </button>
      )}

      {/* Right Glassy Overlay Arrow */}
      {canScrollRight && (
        <button
          onClick={scrollRight}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 transition-all duration-200 hover:scale-110 active:scale-95 flex items-center justify-center rounded-full border border-white/15 bg-[#0a0a0a]/65 backdrop-blur-md shadow-2xl hover:bg-[#0a0a0a]/85 w-12 h-12 text-white cursor-pointer"
        >
          <ChevronRight className="w-6 h-6" strokeWidth={2} />
        </button>
      )}

      <div
        ref={carouselRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        onWheel={handleWheel}
        className="flex w-full overflow-x-scroll scrollbar-none py-4 gap-6 scroll-smooth select-none cursor-grab active:cursor-grabbing"
        style={{ scrollbarWidth: "none" }}
      >
        {items.map((item, index) => (
          <Card key={index} {...item} />
        ))}
      </div>
    </div>
  )
}

export function Card({ category, title, src, content }: CardProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <motion.div
        onClick={() => setOpen(true)}
        className="relative flex-shrink-0 w-[280px] md:w-[360px] h-[380px] md:h-[480px] rounded-[32px] overflow-hidden cursor-pointer group"
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {/* Shadow Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/80 z-10 pointer-events-none" />
        
        {/* Background Image */}
        <img
          src={src}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Floating Category Tag */}
        <div className="absolute top-6 left-6 z-20">
          <span
            style={{
              background: 'rgba(0, 102, 204, 0.45)',
              backdropFilter: 'blur(20px) saturate(220%)',
              WebkitBackdropFilter: 'blur(20px) saturate(220%)',
              border: '1px solid rgba(255, 255, 255, 0.18)',
              borderRadius: '9999px',
              padding: '6px 14px',
              color: '#ffffff',
              fontSize: '11px',
              fontWeight: '700',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
              textShadow: '0 1px 2px rgba(0, 0, 0, 0.4)',
            }}
          >
            {category}
          </span>
        </div>

        {/* Title Block */}
        <div className="absolute bottom-8 left-8 right-8 z-20 text-left">
          <h3
            className="text-white text-xl md:text-2xl font-bold leading-tight"
            style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
          >
            {title}
          </h3>
          <p
            className="text-white/60 text-[13px] mt-2 underline"
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
          >
            Learn more &rarr;
          </p>
        </div>
      </motion.div>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 overflow-y-auto">
            {/* Dark Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Dialog Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="relative max-w-2xl w-full rounded-3xl overflow-hidden bg-[#0a0a0a] border border-white/[0.08] shadow-2xl z-50 my-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setOpen(false)}
                className="absolute top-6 right-6 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center border border-white/15 text-white z-50 cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Cover Image */}
              <div className="relative w-full h-[220px] md:h-[280px]">
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80 z-15" />
                <img src={src} alt={title} className="w-full h-full object-cover" />
                <div className="absolute bottom-6 left-6 md:left-12 z-20 text-left">
                  <span
                    style={{
                      background: 'rgba(0, 102, 204, 0.45)',
                      backdropFilter: 'blur(20px) saturate(220%)',
                      WebkitBackdropFilter: 'blur(20px) saturate(220%)',
                      border: '1px solid rgba(255, 255, 255, 0.18)',
                      borderRadius: '9999px',
                      padding: '6px 14px',
                      color: '#ffffff',
                      fontSize: '11px',
                      fontWeight: '700',
                      letterSpacing: '1px',
                      textTransform: 'uppercase',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
                      textShadow: '0 1px 2px rgba(0, 0, 0, 0.4)',
                    }}
                  >
                    {category}
                  </span>
                  <h3
                    className="text-white text-2xl md:text-3xl font-bold leading-tight mt-3"
                    style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                  >
                    {title}
                  </h3>
                </div>
              </div>

              {/* Dynamic Content */}
              <div className="overflow-y-auto max-h-[calc(85vh-280px)] scrollbar-thin scrollbar-track-white/5 scrollbar-thumb-white/10 text-left">
                {content}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
