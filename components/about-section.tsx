"use client"

import { useRef, useEffect, useState } from "react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"

const stats = [
  { value: 25, suffix: "+", label: "Years Experience" },
  { value: 50000, suffix: "+", label: "Happy Customers" },
  { value: 500, suffix: "+", label: "Jewellery Collections" },
]

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      const duration = 2000
      const steps = 60
      const stepValue = value / steps
      let current = 0
      const timer = setInterval(() => {
        current += stepValue
        if (current >= value) {
          setCount(value)
          clearInterval(timer)
        } else {
          setCount(Math.floor(current))
        }
      }, duration / steps)
      return () => clearInterval(timer)
    }
  }, [isInView, value])

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}

export function AboutSection() {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.2 })

  return (
    <section id="about" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 marble-texture" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-20 right-10 w-40 h-40 rounded-full bg-accent/5 blur-3xl" />

      <div className="container mx-auto px-6" ref={containerRef}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm tracking-[0.3em] uppercase mb-4 block">
            Our Story
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
            Crafting <span className="italic text-gold-gradient">Dreams</span> Since 1999
          </h2>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent mx-auto" />
        </motion.div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Images - Editorial Layout */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Main Image */}
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl shadow-charcoal/20">
              <Image
                src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800&q=80"
                alt="Luxury jewellery showroom"
                width={600}
                height={700}
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent" />
            </div>

            {/* Overlapping Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="absolute -bottom-10 -right-10 lg:right-auto lg:-left-10 w-48 h-64 rounded-xl overflow-hidden shadow-xl border-4 border-background z-20"
            >
              <Image
                src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400&q=80"
                alt="Handcrafted jewellery"
                width={200}
                height={280}
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Golden frame decoration */}
            <div className="absolute top-6 left-6 w-full h-full border-2 border-primary/20 rounded-2xl -z-10" />
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <h3 className="font-serif text-2xl md:text-3xl text-foreground">
                Where Tradition Meets <span className="italic">Artistry</span>
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                For over two decades, Lumiere Jewels has been the trusted destination for 
                discerning patrons seeking exceptional craftsmanship. Our master artisans 
                blend centuries-old techniques with contemporary design sensibilities to 
                create pieces that transcend time.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Each creation in our collection tells a story of dedication, precision, 
                and an unwavering commitment to excellence. From bridal treasures to 
                everyday elegance, we craft jewellery that becomes a cherished part of 
                your most precious moments.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-serif text-gold-gradient font-bold mb-2">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-xs text-muted-foreground tracking-wide uppercase">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Signature */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="pt-6"
            >
              <p className="font-serif italic text-lg text-foreground mb-2">
                &quot;Excellence is not a skill, it&apos;s an attitude.&quot;
              </p>
              <p className="text-sm text-muted-foreground">
                - The Lumiere Family
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
