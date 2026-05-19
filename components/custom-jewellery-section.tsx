"use client"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { Upload, MessageCircle, Sparkles } from "lucide-react"
import Image from "next/image"

export function CustomJewellerySection() {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.2 })
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    description: "",
  })
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setUploadedImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=1920&q=80"
          alt="Jewellery workshop"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/85" />
      </div>

      {/* Golden decorative lines */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="container mx-auto px-6 relative z-10" ref={containerRef}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <Sparkles className="text-primary" size={24} />
              <span className="text-primary text-sm tracking-[0.3em] uppercase">
                Custom Design
              </span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6">
              Design Your <span className="italic text-gold-gradient">Dream</span> Jewellery
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              Have a unique vision? Our master artisans can bring your imagination to life. 
              Share your inspiration, and we&apos;ll craft a one-of-a-kind masterpiece 
              exclusively for you.
            </p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-6 mb-10">
              {[
                { title: "Expert Artisans", desc: "25+ years of experience" },
                { title: "Premium Materials", desc: "Only the finest metals & gems" },
                { title: "Your Vision", desc: "Completely personalized design" },
                { title: "Fair Pricing", desc: "Transparent cost breakdown" },
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                >
                  <h4 className="text-white font-medium mb-1">{feature.title}</h4>
                  <p className="text-white/50 text-sm">{feature.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* WhatsApp Button */}
            <a
              href="https://wa.me/919876543210?text=Hi, I'm interested in custom jewellery design."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#25D366] text-white font-medium rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-[#25D366]/30 hover:scale-105"
            >
              <MessageCircle size={20} />
              Discuss on WhatsApp
            </a>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="glass-dark rounded-2xl p-8">
              <h3 className="font-serif text-2xl text-white mb-6">
                Share Your <span className="italic">Vision</span>
              </h3>
              <form className="space-y-5">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-white/70 text-sm mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/40 focus:outline-none focus:border-primary transition-colors"
                    placeholder="Enter your name"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-white/70 text-sm mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/40 focus:outline-none focus:border-primary transition-colors"
                    placeholder="+91 98765 43210"
                  />
                </div>

                {/* Description */}
                <div>
                  <label htmlFor="description" className="block text-white/70 text-sm mb-2">
                    Describe Your Dream Design
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/40 focus:outline-none focus:border-primary transition-colors resize-none"
                    placeholder="Tell us about your vision..."
                  />
                </div>

                {/* Image Upload */}
                <div>
                  <label className="block text-white/70 text-sm mb-2">
                    Upload Inspiration Image (Optional)
                  </label>
                  <div className="relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                    <div className="flex items-center justify-center gap-3 px-4 py-6 border-2 border-dashed border-white/20 rounded-lg text-white/50 hover:border-primary/50 hover:text-white/70 transition-colors">
                      <Upload size={20} />
                      <span className="text-sm">
                        {uploadedImage ? "Image uploaded!" : "Click or drag to upload"}
                      </span>
                    </div>
                    {uploadedImage && (
                      <div className="mt-3 relative w-20 h-20 rounded-lg overflow-hidden">
                        <Image
                          src={uploadedImage}
                          alt="Uploaded inspiration"
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="luxury-btn w-full px-6 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground font-medium tracking-wide rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-primary/30"
                >
                  Submit Inquiry
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
