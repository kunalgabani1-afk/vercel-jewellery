"use client"

import { useRef, useState } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { X, Instagram } from "lucide-react"

const galleryImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80",
    alt: "Bridal necklace set",
    size: "large",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80",
    alt: "Gold kundan necklace",
    size: "small",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80",
    alt: "Diamond ring",
    size: "small",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800&q=80",
    alt: "Antique gold jewellery",
    size: "large",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&q=80",
    alt: "Gold bangles",
    size: "small",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80",
    alt: "Chandelier earrings",
    size: "small",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&q=80",
    alt: "Diamond pendant",
    size: "small",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800&q=80",
    alt: "Jewellery showroom",
    size: "large",
  },
]

export function GallerySection() {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.1 })
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null)

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden bg-secondary/30">
      <div className="container mx-auto px-6" ref={containerRef}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm tracking-[0.3em] uppercase mb-4 block">
            Visual Stories
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
            Our <span className="italic text-gold-gradient">Gallery</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A glimpse into our world of exquisite craftsmanship and timeless beauty.
          </p>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mt-6" />
        </motion.div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="break-inside-avoid group cursor-pointer"
              onClick={() => setSelectedImage(image)}
            >
              <div
                className={`relative overflow-hidden rounded-xl ${
                  image.size === "large" ? "aspect-[4/5]" : "aspect-square"
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-colors duration-300 flex items-center justify-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileHover={{ opacity: 1, scale: 1 }}
                    className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <span className="text-primary text-xl">+</span>
                  </motion.div>
                </div>
                {/* Shimmer effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                {/* Golden border glow on hover */}
                <div className="absolute inset-0 rounded-xl border-2 border-primary/0 group-hover:border-primary/40 transition-colors duration-500" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Instagram CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <a
            href="https://instagram.com/lumierejewels"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full overflow-hidden transition-all duration-500"
          >
            {/* Background with gradient */}
            <span className="absolute inset-0 bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] opacity-90 group-hover:opacity-100 transition-opacity" />
            
            {/* Glow animation */}
            <motion.span
              animate={{
                boxShadow: [
                  "0 0 20px rgba(253,29,29,0.3)",
                  "0 0 40px rgba(253,29,29,0.5)",
                  "0 0 20px rgba(253,29,29,0.3)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 rounded-full"
            />
            
            {/* Shine sweep */}
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            
            {/* Content */}
            <Instagram size={20} className="relative z-10 text-white" />
            <span className="relative z-10 text-white font-medium tracking-wide">
              Follow on Instagram
            </span>
            
            {/* Magnetic hover effect */}
            <motion.span
              className="absolute inset-0 rounded-full"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            />
          </a>
        </motion.div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            {/* Dark cinematic background */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-charcoal/95 backdrop-blur-md"
            />
            
            {/* Image container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Elegant close button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-14 right-0 w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 hover:scale-110 transition-all duration-300 z-10"
                aria-label="Close lightbox"
              >
                <X size={24} />
              </button>
              
              {/* Image with frame */}
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                <Image
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  fill
                  className="object-cover"
                />
                {/* Subtle vignette */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.2)_100%)]" />
              </div>
              
              {/* Caption */}
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-white/80 text-center mt-6 font-serif text-lg italic"
              >
                {selectedImage.alt}
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
