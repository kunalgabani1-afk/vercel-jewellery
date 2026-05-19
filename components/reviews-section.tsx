"use client"

import { useRef, useCallback, useEffect, useState } from "react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"

const reviews = [
  {
    id: 1,
    name: "Priya Sharma",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    jewelleryImage: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&q=80",
    rating: 5,
    review: "The bridal set I purchased exceeded all my expectations. The craftsmanship is impeccable, and the design perfectly captured my vision. Lumiere made my wedding day even more special.",
    date: "March 2024",
  },
  {
    id: 2,
    name: "Ananya Patel",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    jewelleryImage: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&q=80",
    rating: 5,
    review: "I&apos;ve been a loyal customer for years. Every piece from Lumiere has been a treasure. Their attention to detail and customer service is unmatched in the industry.",
    date: "February 2024",
  },
  {
    id: 3,
    name: "Meera Reddy",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80",
    jewelleryImage: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&q=80",
    rating: 5,
    review: "The custom engagement ring they designed for us was absolutely stunning. They listened to every detail and created something truly unique. Worth every penny!",
    date: "January 2024",
  },
  {
    id: 4,
    name: "Kavitha Nair",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80",
    jewelleryImage: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400&q=80",
    rating: 5,
    review: "Their temple jewellery collection is magnificent. The traditional designs with modern craftsmanship make each piece a work of art. Highly recommended!",
    date: "December 2023",
  },
]

export function ReviewsSection() {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.2 })
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "center" },
    [Autoplay({ delay: 5000, stopOnInteraction: false })]
  )
  const [selectedIndex, setSelectedIndex] = useState(0)

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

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
    <section id="reviews" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 marble-texture" />

      <div className="container mx-auto px-6" ref={containerRef}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm tracking-[0.3em] uppercase mb-4 block">
            Testimonials
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
            What Our <span className="italic text-gold-gradient">Clients</span> Say
          </h2>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent mx-auto" />
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {reviews.map((review, index) => (
                <div
                  key={review.id}
                  className="flex-[0_0_100%] min-w-0 md:flex-[0_0_80%] lg:flex-[0_0_60%] px-4"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{
                      opacity: selectedIndex === index ? 1 : 0.5,
                      scale: selectedIndex === index ? 1 : 0.95,
                    }}
                    transition={{ duration: 0.4 }}
                    className="bg-card rounded-2xl p-8 shadow-xl shadow-charcoal/5 border border-border"
                  >
                    {/* Quote Icon */}
                    <Quote className="text-primary/20 w-12 h-12 mb-6" />

                    {/* Review Text */}
                    <p className="text-foreground text-lg leading-relaxed mb-8 font-serif italic">
                      &quot;{review.review}&quot;
                    </p>

                    <div className="flex items-center gap-6">
                      {/* Customer Image */}
                      <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-primary/20">
                        <Image
                          src={review.image}
                          alt={review.name}
                          fill
                          className="object-cover"
                        />
                      </div>

                      <div className="flex-1">
                        <h4 className="font-medium text-foreground">{review.name}</h4>
                        <p className="text-sm text-muted-foreground">{review.date}</p>
                        {/* Stars */}
                        <div className="flex gap-1 mt-1">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star
                              key={i}
                              size={14}
                              className="fill-primary text-primary"
                            />
                          ))}
                        </div>
                      </div>

                      {/* Jewellery Image */}
                      <div className="hidden sm:block relative w-20 h-20 rounded-lg overflow-hidden">
                        <Image
                          src={review.jewelleryImage}
                          alt="Purchased jewellery"
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={scrollPrev}
              className="w-12 h-12 rounded-full glass flex items-center justify-center text-foreground transition-all hover:bg-white/80 hover:scale-110"
              aria-label="Previous review"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  className={`transition-all duration-300 ${
                    selectedIndex === index
                      ? "w-8 h-2 bg-primary rounded-full"
                      : "w-2 h-2 bg-border rounded-full"
                  }`}
                  aria-label={`Go to review ${index + 1}`}
                />
              ))}
            </div>
            <button
              onClick={scrollNext}
              className="w-12 h-12 rounded-full glass flex items-center justify-center text-foreground transition-all hover:bg-white/80 hover:scale-110"
              aria-label="Next review"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
