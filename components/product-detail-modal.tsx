"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { X, ZoomIn, ZoomOut, ChevronLeft, ChevronRight } from "lucide-react"

interface Product {
  id: number
  name: string
  category: string
  price: string
  image: string
  images?: string[]
  description?: string
}

interface ProductDetailModalProps {
  product: Product | null
  isOpen: boolean
  onClose: () => void
}

const previewImages: Record<string, string[]> = {
  rings: [
    "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80",
    "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=800&q=80",
    "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&q=80",
  ],
  necklaces: [
    "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80",
    "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80",
    "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800&q=80",
  ],
  earrings: [
    "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80",
    "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=800&q=80",
    "https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?w=800&q=80",
  ],
  bangles: [
    "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800&q=80",
    "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800&q=80",
    "https://images.unsplash.com/photo-1601821765780-754fa98637c1?w=800&q=80",
  ],
  default: [
    "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80",
    "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80",
    "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800&q=80",
  ],
}

export function ProductDetailModal({ product, isOpen, onClose }: ProductDetailModalProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [zoomLevel, setZoomLevel] = useState(1)

  if (!product) return null

  const images = previewImages[product.category] || previewImages.default
  const currentImage = images[selectedImageIndex]

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 0.5, 3))
  }

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 0.5, 1))
  }

  const handlePrevImage = () => {
    setSelectedImageIndex(prev => (prev === 0 ? images.length - 1 : prev - 1))
    setZoomLevel(1)
  }

  const handleNextImage = () => {
    setSelectedImageIndex(prev => (prev === images.length - 1 ? 0 : prev + 1))
    setZoomLevel(1)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-charcoal/80 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 w-full max-w-5xl max-h-[90vh] bg-background rounded-2xl overflow-hidden shadow-2xl"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full glass flex items-center justify-center text-foreground hover:bg-white/80 transition-colors"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div className="grid md:grid-cols-2 h-full">
              {/* Image Section */}
              <div className="relative bg-secondary/30 p-6">
                {/* Main Image */}
                <div className="relative aspect-square rounded-xl overflow-hidden bg-white">
                  <motion.div
                    animate={{ scale: zoomLevel }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full cursor-zoom-in"
                    onClick={handleZoomIn}
                  >
                    <Image
                      src={currentImage}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                  </motion.div>

                  {/* Navigation Arrows */}
                  <button
                    onClick={handlePrevImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass flex items-center justify-center text-foreground hover:bg-white/80 transition-all"
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={handleNextImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass flex items-center justify-center text-foreground hover:bg-white/80 transition-all"
                    aria-label="Next image"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>

                {/* Zoom Controls */}
                <div className="flex items-center justify-center gap-3 mt-4">
                  <button
                    onClick={handleZoomOut}
                    disabled={zoomLevel <= 1}
                    className="w-8 h-8 rounded-full bg-background flex items-center justify-center text-foreground disabled:opacity-50 transition-all hover:bg-secondary"
                    aria-label="Zoom out"
                  >
                    <ZoomOut size={16} />
                  </button>
                  <span className="text-sm text-muted-foreground w-16 text-center">
                    {Math.round(zoomLevel * 100)}%
                  </span>
                  <button
                    onClick={handleZoomIn}
                    disabled={zoomLevel >= 3}
                    className="w-8 h-8 rounded-full bg-background flex items-center justify-center text-foreground disabled:opacity-50 transition-all hover:bg-secondary"
                    aria-label="Zoom in"
                  >
                    <ZoomIn size={16} />
                  </button>
                </div>

                {/* Thumbnail Strip */}
                <div className="flex items-center justify-center gap-3 mt-4">
                  {images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setSelectedImageIndex(index)
                        setZoomLevel(1)
                      }}
                      className={`relative w-16 h-16 rounded-lg overflow-hidden transition-all ${
                        selectedImageIndex === index
                          ? "ring-2 ring-primary ring-offset-2"
                          : "opacity-60 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${product.name} view ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Details Section */}
              <div className="p-8 flex flex-col justify-center">
                <span className="text-primary text-sm tracking-[0.2em] uppercase mb-3">
                  {product.category}
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
                  {product.name}
                </h2>
                <p className="text-3xl font-medium text-gold-gradient mb-6">
                  {product.price}
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  This exquisite piece showcases the finest craftsmanship from our master 
                  artisans. Each detail has been meticulously designed to capture light 
                  and radiate timeless elegance. Perfect for special occasions or as a 
                  treasured heirloom.
                </p>

                {/* Features */}
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-sm text-foreground">BIS Hallmarked Gold</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-sm text-foreground">Certified Authenticity</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-sm text-foreground">Lifetime Service Warranty</span>
                  </div>
                </div>

                {/* CTA */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="luxury-btn flex-1 px-6 py-3 bg-gradient-to-r from-primary to-accent text-primary-foreground font-medium tracking-wide rounded-full text-center transition-all hover:shadow-lg hover:shadow-primary/30"
                  >
                    Inquire on WhatsApp
                  </a>
                  <button className="flex-1 px-6 py-3 border border-border text-foreground font-medium tracking-wide rounded-full transition-all hover:bg-secondary">
                    Book Appointment
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
