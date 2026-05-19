"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Shield, Award, Gem, Heart } from "lucide-react"

const certifications = [
  {
    icon: Shield,
    title: "BIS Hallmark",
    description: "All our gold jewellery is certified with Bureau of Indian Standards hallmark",
  },
  {
    icon: Award,
    title: "Certified Diamonds",
    description: "IGI and GIA certified diamonds with authenticity guarantee",
  },
  {
    icon: Gem,
    title: "Genuine Gemstones",
    description: "Laboratory tested and certified precious & semi-precious stones",
  },
  {
    icon: Heart,
    title: "Lifetime Service",
    description: "Free lifetime polishing, rhodium plating, and basic repairs",
  },
]

const careTips = [
  {
    title: "Gold Care",
    tips: [
      "Clean with mild soap and warm water",
      "Avoid harsh chemicals and chlorine",
      "Store separately to prevent scratches",
    ],
  },
  {
    title: "Diamond Care",
    tips: [
      "Clean with ammonia-based cleaner",
      "Handle by edges, not the stone",
      "Annual professional inspection",
    ],
  },
  {
    title: "Storage Tips",
    tips: [
      "Use soft cloth pouches for each piece",
      "Keep away from direct sunlight",
      "Maintain moderate humidity",
    ],
  },
]

export function CertificationsSection() {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.2 })

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden bg-secondary/30">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="container mx-auto px-6" ref={containerRef}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm tracking-[0.3em] uppercase mb-4 block">
            Trust & Quality
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
            Our <span className="italic text-gold-gradient">Promise</span> to You
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Every piece we create comes with our commitment to quality, authenticity, 
            and lifelong support.
          </p>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mt-6" />
        </motion.div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="h-full bg-background rounded-2xl p-6 border border-border transition-all duration-500 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <cert.icon className="text-primary" size={24} />
                </div>
                <h3 className="font-serif text-xl text-foreground mb-3">{cert.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {cert.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Care Tips */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h3 className="font-serif text-2xl md:text-3xl text-foreground text-center mb-10">
            Jewellery <span className="italic">Care</span> Tips
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {careTips.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                className="bg-background rounded-2xl p-6 border border-border"
              >
                <h4 className="font-serif text-lg text-foreground mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  {category.title}
                </h4>
                <ul className="space-y-3">
                  {category.tips.map((tip) => (
                    <li
                      key={tip}
                      className="text-muted-foreground text-sm pl-4 border-l border-border"
                    >
                      {tip}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
