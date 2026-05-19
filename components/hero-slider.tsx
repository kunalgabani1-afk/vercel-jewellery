"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import Image from "next/image"

const slides = [
  {
    id: 1,
    titleLine1: "Timeless",
    titleLine2: "Elegance",
    subtitle: "Discover our exquisite bridal collection, where every piece tells a story of love and tradition",
    image: "/images/hero-1.jpg",
    cta1: "Explore Collection",
    cta1Link: "#collections",
    cta2: "Book Appointment",
    cta2Link: "#contact",
  },
  {
    id: 2,
    titleLine1: "Royal",
    titleLine2: "Heritage",
    subtitle: "Traditional masterpieces reimagined for the modern bride, crafted with passion and precision",
    image: "/images/hero-2.jpg",
    cta1: "View Necklaces",
    cta1Link: "#collections",
    cta2: "Book Appointment",
    cta2Link: "#contact",
  },
  {
    id: 3,
    titleLine1: "Diamond",
    titleLine2: "Dreams",
    subtitle: "Where brilliance meets artistry, creating heirlooms that transcend generations",
    image: "/images/hero-3.jpg",
    cta1: "Shop Diamonds",
    cta1Link: "#collections",
    cta2: "Book Appointment",
    cta2Link: "#about",
  },
]

// Floating Golden Particles with enhanced effects
function GoldenParticles() {
  const [particles, setParticles] = useState<Array<{
    id: number
    left: number
    delay: number
    duration: number
    size: number
    opacity: number
  }>>([])

  useEffect(() => {
    const newParticles = [...Array(40)].map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 10,
      duration: 12 + Math.random() * 8,
      size: 1 + Math.random() * 4,
      opacity: 0.4 + Math.random() * 0.6,
    }))
    setParticles(newParticles)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-20">
      {/* Main floating particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: `${particle.left}%`,
            width: particle.size,
            height: particle.size,
            background: `radial-gradient(circle, rgba(244,229,176,${particle.opacity}) 0%, rgba(212,175,55,${particle.opacity * 0.7}) 50%, transparent 100%)`,
            boxShadow: `0 0 ${particle.size * 4}px rgba(212,175,55,${particle.opacity * 0.5})`,
          }}
          initial={{ y: "110vh", opacity: 0, scale: 0 }}
          animate={{
            y: "-10vh",
            opacity: [0, particle.opacity, particle.opacity, 0],
            scale: [0, 1, 1, 0.5],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "linear",
          }}
        />
      ))}

      {/* Sparkle effects scattered across the screen */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute"
          style={{
            left: `${8 + i * 8}%`,
            top: `${15 + (i % 4) * 20}%`,
          }}
        >
          <motion.div
            className="w-2 h-2 relative"
            animate={{
              scale: [0, 1.5, 0],
              opacity: [0, 1, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.4,
              ease: "easeInOut",
            }}
          >
            {/* Four-point star sparkle */}
            <span className="absolute inset-0 bg-gold-light rounded-full blur-[1px]" />
            <span className="absolute top-1/2 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold-light to-transparent" />
            <span className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-gold-light to-transparent" />
          </motion.div>
        </motion.div>
      ))}

      {/* Soft glowing orbs for depth */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={`orb-${i}`}
          className="absolute rounded-full"
          style={{
            left: `${20 + i * 15}%`,
            top: `${30 + (i % 2) * 40}%`,
            width: 100 + i * 30,
            height: 100 + i * 30,
            background: `radial-gradient(circle, rgba(212,175,55,0.08) 0%, transparent 70%)`,
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 6 + i,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  )
}


export function HeroSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 7000, stopOnInteraction: false }),
  ])

  const [selectedIndex, setSelectedIndex] = useState(0)

  const scrollTo = useCallback(
    (index: number) => {
      if (emblaApi) emblaApi.scrollTo(index)
    },
    [emblaApi]
  )

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return

    onSelect()
    emblaApi.on("select", onSelect)

    return () => {
      emblaApi.off("select", onSelect)
    }
  }, [emblaApi, onSelect])

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Multi-layered cinematic overlays */}
      {/* Base dark overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/40 to-charcoal/80 z-10" />

      {/* Side vignette */}
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/50 via-transparent to-charcoal/50 z-10" />

      {/* Top gradient for navbar */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-charcoal/70 to-transparent z-10" />

      {/* Bottom gradient for scroll indicator */}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-charcoal/80 to-transparent z-10" />

      {/* Warm color grading overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-bronze/15 z-10 mix-blend-overlay" />

      {/* Cinematic vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.5)_100%)] z-10" />

      {/* Golden Particles */}
      <GoldenParticles />

      {/* Main Slider */}
      <div className="overflow-hidden h-full w-full" ref={emblaRef}>
        <div className="flex h-full">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className="flex-[0_0_100%] min-w-0 relative h-full"
            >
              {/* Background Image with Ken Burns zoom effect */}
              <motion.div
                className="absolute inset-0 w-full h-full"
                initial={{ scale: 1.08 }}
                animate={{
                  scale: selectedIndex === index ? 1.02 : 1.08,
                }}
                transition={{
                  duration: 10,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
              >
                <Image
                  src={slide.image}
                  alt={slide.titleLine1 + " " + slide.titleLine2}
                  fill
                  priority={index === 0}
                  className="object-cover object-center scale-[1.02]"
                  sizes="100vw"
                  quality={90}
                />
              </motion.div>

              {/* Content Container */}
              <div className="relative z-20 h-full flex items-center justify-center px-6">
                <div className="container mx-auto">
                  <AnimatePresence mode="wait">
                    {selectedIndex === index && (
                      <motion.div
                        key={slide.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="max-w-5xl mx-auto text-center"
                      >
                        {/* Decorative top element */}
                        <motion.div
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.8, delay: 0.2 }}
                          className="flex items-center justify-center gap-4 mb-8"
                        >
                          <span className="w-16 md:w-24 h-[1px] bg-gradient-to-r from-transparent to-gold-light" />

                          <motion.span
                            animate={{ rotate: 360 }}
                            transition={{
                              duration: 20,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                            className="w-3 h-3 border border-gold-light rotate-45"
                          />

                          <span className="w-16 md:w-24 h-[1px] bg-gradient-to-l from-transparent to-gold-light" />
                        </motion.div>

                        {/* Main Title - Premium Soft Luxury Contrast */}
<div className="mb-4 md:mb-6">
  <motion.h1
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{
      duration: 0.8,
      delay: 0.3,
      ease: "easeOut",
    }}
    className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl tracking-wide leading-none"
  >
    <span className="text-[#f6d57a] drop-shadow-[0_0_22px_rgba(246,213,122,0.85)] brightness-125">
      {slide.titleLine1}
    </span>
  </motion.h1>

  <motion.h1
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{
      duration: 0.8,
      delay: 0.5,
      ease: "easeOut",
    }}
    className="font-serif italic font-light text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-[#fff8ea] tracking-wide mt-2 drop-shadow-[0_0_24px_rgba(255,248,234,0.35)] brightness-125"
  >
    {slide.titleLine2}
  </motion.h1>
</div>

{/* Subtitle */}
<motion.p
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.7 }}
  className="!text-white text-sm sm:text-base md:text-lg max-w-2xl mx-auto mb-10 md:mb-14 tracking-wide leading-relaxed font-medium drop-shadow-[0_0_30px_rgba(255,255,255,0.85)]"
>
  {slide.subtitle}
</motion.p>

                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dots Indicator - Premium animated design */}
      <div className="absolute bottom-28 md:bottom-32 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollTo(index)}
            className="group relative p-1"
            aria-label={`Go to slide ${index + 1}`}
          >
            <span
              className={`block transition-all duration-500 rounded-full ${
                selectedIndex === index
                  ? "w-10 h-2 bg-gradient-to-r from-primary via-gold-light to-primary shadow-[0_0_15px_rgba(212,175,55,0.6)]"
                  : "w-2 h-2 bg-white/40 group-hover:bg-white/70"
              }`}
            />
          </button>
        ))}
      </div>

      {/* Elegant Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-3"
      >
        <span className="text-white/60 text-[10px] md:text-xs tracking-[0.4em] uppercase font-light">
          Scroll
        </span>

        <motion.div
          className="relative w-6 h-10 md:w-7 md:h-12 rounded-full border border-white/30 flex justify-center pt-2"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <motion.span
            className="w-1 h-2 md:w-1.5 md:h-3 bg-gradient-to-b from-gold-light to-primary rounded-full"
            animate={{ y: [0, 16, 0], opacity: [1, 0.4, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>

      {/* Decorative corner accents */}
      <div className="absolute top-24 left-8 w-20 h-20 border-l border-t border-gold-light/20 z-20 hidden lg:block" />

      <div className="absolute top-24 right-8 w-20 h-20 border-r border-t border-gold-light/20 z-20 hidden lg:block" />

      <div className="absolute bottom-24 left-8 w-20 h-20 border-l border-b border-gold-light/20 z-20 hidden lg:block" />

      <div className="absolute bottom-24 right-8 w-20 h-20 border-r border-b border-gold-light/20 z-20 hidden lg:block" />
    </section>
  )
}