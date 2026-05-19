"use client"

import { useRef, useEffect, useState } from "react"
import { motion, useInView } from "framer-motion"
import { TrendingUp, TrendingDown } from "lucide-react"

const rates = [
  {
    id: "gold-24k",
    name: "Gold 24K",
    rate: "₹7,250",
    unit: "per gram",
    change: "+1.2%",
    trend: "up",
    icon: "Au",
    color: "from-yellow-400 to-amber-600",
  },
  {
    id: "gold-22k",
    name: "Gold 22K",
    rate: "₹6,645",
    unit: "per gram",
    change: "+1.1%",
    trend: "up",
    icon: "Au",
    color: "from-amber-400 to-orange-500",
  },
  {
    id: "silver",
    name: "Silver",
    rate: "₹92",
    unit: "per gram",
    change: "-0.3%",
    trend: "down",
    icon: "Ag",
    color: "from-slate-300 to-slate-500",
  },
  {
    id: "diamond",
    name: "Diamond",
    rate: "₹45,000",
    unit: "per carat",
    change: "+0.5%",
    trend: "up",
    icon: "C",
    color: "from-blue-200 to-blue-400",
  },
]

function AnimatedNumber({ value }: { value: string }) {
  const [displayValue, setDisplayValue] = useState(value)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      setDisplayValue(value)
    }
  }, [isInView, value])

  return <span ref={ref}>{displayValue}</span>
}

export function GoldRatesSection() {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.2 })

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      
      {/* Decorative sparkles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-primary"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.3,
            }}
            style={{
              top: `${20 + Math.random() * 60}%`,
              left: `${10 + Math.random() * 80}%`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10" ref={containerRef}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm tracking-[0.3em] uppercase mb-4 block">
            Live Rates
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
            Today&apos;s <span className="italic text-gold-gradient">Precious Metals</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Stay updated with the latest market rates. Prices updated daily for your convenience.
          </p>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mt-6" />
        </motion.div>

        {/* Rates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {rates.map((rate, index) => (
            <motion.div
              key={rate.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative glass rounded-2xl p-6 border border-primary/10 transition-all duration-500 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10">
                {/* Sparkle animation on hover */}
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="w-4 h-4 text-primary"
                  >
                    ✦
                  </motion.div>
                </div>

                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${rate.color} flex items-center justify-center mb-5 shadow-lg`}
                >
                  <span className="text-white font-bold text-lg">{rate.icon}</span>
                </div>

                {/* Name */}
                <h3 className="text-lg font-medium text-foreground mb-1">{rate.name}</h3>
                <p className="text-xs text-muted-foreground mb-4">{rate.unit}</p>

                {/* Rate */}
                <div className="flex items-end justify-between">
                  <p className="text-3xl font-serif text-gold-gradient font-bold">
                    <AnimatedNumber value={rate.rate} />
                  </p>
                  <div
                    className={`flex items-center gap-1 text-sm ${
                      rate.trend === "up" ? "text-green-600" : "text-red-500"
                    }`}
                  >
                    {rate.trend === "up" ? (
                      <TrendingUp size={14} />
                    ) : (
                      <TrendingDown size={14} />
                    )}
                    <span>{rate.change}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Disclaimer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center text-xs text-muted-foreground mt-8"
        >
          * Rates are indicative and subject to market fluctuations. Contact us for exact pricing.
        </motion.p>
      </div>
    </section>
  )
}
