"use client"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"
import { MapPin, Phone, Mail, Clock, MessageCircle, Send } from "lucide-react"

const contactInfo = [
  {
    icon: Phone,
    title: "Phone Number",
    lines: ["+91 98765 43210", "+91 22 1234 5678"],
  },
  {
    icon: Mail,
    title: "Email Address",
    lines: ["info@lumierejewels.com", "sales@lumierejewels.com"],
  },
  {
    icon: Clock,
    title: "Opening Hours",
    lines: ["Mon - Sat: 10:00 AM - 8:00 PM", "Sunday: 11:00 AM - 6:00 PM"],
  },
  {
    icon: MapPin,
    title: "Address",
    lines: ["123 Jewellery Lane, Zaveri Bazaar", "Mumbai, Maharashtra 400001"],
  },
]

export function ContactSection() {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.2 })
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log(formData)
  }

  return (
    <section id="contact" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=1920&q=80"
          alt="Showroom interior"
          fill
          className="object-cover opacity-5"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/98 to-background" />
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
            Get in Touch
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
            Visit Our <span className="italic text-gold-gradient">Showroom</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Experience our collection in person. Our experts are ready to help you find 
            the perfect piece.
          </p>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mt-6" />
        </motion.div>

        {/* Large Premium Map */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-10"
        >
          <div className="relative rounded-3xl overflow-hidden border-2 border-primary/20 shadow-2xl shadow-primary/5">
            {/* Decorative corners */}
            <div className="absolute top-0 left-0 w-16 h-16 border-l-2 border-t-2 border-primary/40 rounded-tl-3xl z-10" />
            <div className="absolute top-0 right-0 w-16 h-16 border-r-2 border-t-2 border-primary/40 rounded-tr-3xl z-10" />
            <div className="absolute bottom-0 left-0 w-16 h-16 border-l-2 border-b-2 border-primary/40 rounded-bl-3xl z-10" />
            <div className="absolute bottom-0 right-0 w-16 h-16 border-r-2 border-b-2 border-primary/40 rounded-br-3xl z-10" />
            
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3773.6899779881!2d72.8307!3d18.9480!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7ce41910e33b1%3A0x1a8d6c0f9b2e3d4a!2sZaveri%20Bazaar!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="400"
              style={{ border: 0, filter: "sepia(15%) saturate(90%)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Showroom Location"
              className="w-full"
            />
          </div>
        </motion.div>

        {/* 4 Elegant Information Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {contactInfo.map((info, index) => (
            <motion.div
              key={info.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative bg-card rounded-2xl p-6 border border-border overflow-hidden transition-all duration-500 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10"
            >
              {/* Vintage border decoration */}
              <div className="absolute top-0 left-0 w-8 h-8 border-l border-t border-primary/30 rounded-tl-2xl" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-r border-b border-primary/30 rounded-br-2xl" />
              
              {/* Warm luxury shadow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <info.icon className="text-primary" size={22} />
                </div>
                <h4 className="font-serif text-lg text-foreground mb-3">{info.title}</h4>
                {info.lines.map((line, i) => (
                  <p key={i} className="text-muted-foreground text-sm leading-relaxed">
                    {line}
                  </p>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Contact Form and WhatsApp CTA */}
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="glass rounded-3xl p-8 border border-primary/10">
              <h3 className="font-serif text-2xl text-foreground mb-6">
                Send us a <span className="italic text-gold-gradient">Message</span>
              </h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="contact-name" className="block text-foreground text-sm mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3.5 bg-background border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-foreground text-sm mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="contact-phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3.5 bg-background border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all"
                    placeholder="+91 98765 43210"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-foreground text-sm mb-2">
                    Your Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3.5 bg-background border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all resize-none"
                    placeholder="How can we help you?"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="group relative w-full flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-primary via-gold-light to-primary text-primary-foreground font-medium tracking-wide rounded-xl overflow-hidden transition-all duration-500 hover:shadow-[0_0_30px_rgba(212,175,55,0.4)]"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  <Send size={18} className="relative z-10" />
                  <span className="relative z-10">Send Message</span>
                </button>
              </form>
            </div>
          </motion.div>

          {/* WhatsApp & Additional Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col justify-center"
          >
            <div className="text-center lg:text-left mb-8">
              <h3 className="font-serif text-2xl text-foreground mb-4">
                Prefer to <span className="italic text-gold-gradient">Chat?</span>
              </h3>
              <p className="text-muted-foreground mb-6">
                Connect with us instantly on WhatsApp for quick inquiries, 
                appointment bookings, or to discuss your dream jewellery piece.
              </p>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center justify-center gap-3 px-8 py-5 bg-[#25D366] text-white font-medium rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_rgba(37,211,102,0.4)] hover:scale-[1.02]"
            >
              {/* Shine effect */}
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <MessageCircle size={24} className="relative z-10" />
              <span className="relative z-10 text-lg">Chat with us on WhatsApp</span>
            </a>

            {/* Trust badges */}
            <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-6">
              <div className="flex items-center gap-2 text-muted-foreground">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-primary text-xs font-bold">BIS</span>
                </div>
                <span className="text-sm">Hallmark Certified</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-primary text-xs font-bold">30+</span>
                </div>
                <span className="text-sm">Years of Trust</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
