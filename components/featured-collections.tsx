"use client"

import { useState, useRef } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Heart, X, Sparkles } from "lucide-react"

const categories = [
  { id: "all", name: "All" },
  { id: "necklaces", name: "Necklaces" },
  { id: "rings", name: "Rings" },
  { id: "earrings", name: "Earrings" },
  { id: "bangles", name: "Bangles" },
  { id: "diamonds", name: "Diamonds" },
  { id: "bridal", name: "Bridal Sets" },
]

const products = [
  {
    id: 1,
    name: "Royal Kundan Necklace",
    category: "necklaces",
    price: "Starting from Rs. 2,45,000",
    weight: "45 grams",
    purity: "22K Gold",
    description: "An exquisite piece featuring traditional Kundan work with meenakari detailing. Perfect for bridal occasions.",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80",
  },
  {
    id: 2,
    name: "Diamond Solitaire Ring",
    category: "rings",
    price: "Starting from Rs. 1,85,000",
    weight: "8 grams",
    purity: "18K White Gold",
    description: "A stunning solitaire featuring a brilliant-cut diamond set in a classic prong setting.",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80",
  },
  {
    id: 3,
    name: "Chandelier Earrings",
    category: "earrings",
    price: "Starting from Rs. 95,000",
    weight: "18 grams",
    purity: "22K Gold",
    description: "Elegant chandelier earrings with intricate filigree work and pearl drops.",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80",
  },
  {
    id: 4,
    name: "Temple Gold Bangles",
    category: "bangles",
    price: "Starting from Rs. 3,20,000",
    weight: "65 grams",
    purity: "22K Gold",
    description: "Traditional temple jewellery bangles featuring goddess motifs and antique finish.",
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&q=80",
  },
  {
    id: 5,
    name: "Princess Cut Diamond",
    category: "diamonds",
    price: "Starting from Rs. 5,50,000",
    weight: "1.5 carats",
    purity: "VVS1 Clarity",
    description: "A magnificent princess-cut diamond with exceptional brilliance and fire.",
    image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&q=80",
  },
  {
    id: 6,
    name: "Complete Bridal Set",
    category: "bridal",
    price: "Starting from Rs. 12,00,000",
    weight: "180 grams",
    purity: "22K Gold",
    description: "A complete bridal ensemble featuring necklace, earrings, bangles, and maang tikka.",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80",
  },
  {
    id: 7,
    name: "Antique Gold Necklace",
    category: "necklaces",
    price: "Starting from Rs. 1,75,000",
    weight: "35 grams",
    purity: "22K Gold",
    description: "Vintage-inspired necklace with antique finish and ruby accents.",
    image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=600&q=80",
  },
  {
    id: 8,
    name: "Emerald Statement Ring",
    category: "rings",
    price: "Starting from Rs. 2,25,000",
    weight: "12 grams",
    purity: "18K Gold",
    description: "A bold statement ring featuring a natural emerald surrounded by diamonds.",
    image: "https://images.unsplash.com/photo-1608042314453-ae338d80c427?w=600&q=80",
  },
]

// Product Detail Modal
function ProductModal({ 
  product, 
  onClose 
}: { 
  product: typeof products[0] | null
  onClose: () => void 
}) {
  if (!product) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/90 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative max-w-4xl w-full bg-background rounded-3xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-charcoal/80 flex items-center justify-center text-white hover:bg-charcoal transition-colors"
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        <div className="grid md:grid-cols-2">
          {/* Image */}
          <div className="relative aspect-square md:aspect-auto">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
            />
            {/* Shimmer overlay */}
            <motion.div
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            />
          </div>

          {/* Content */}
          <div className="p-8 md:p-10 flex flex-col">
            <span className="text-primary text-sm tracking-[0.2em] uppercase mb-2">
              {categories.find(c => c.id === product.category)?.name}
            </span>
            <h3 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
              {product.name}
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              {product.description}
            </p>

            {/* Details */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-secondary/50 rounded-xl p-4">
                <span className="text-xs text-muted-foreground uppercase tracking-wider">Weight</span>
                <p className="text-foreground font-medium mt-1">{product.weight}</p>
              </div>
              <div className="bg-secondary/50 rounded-xl p-4">
                <span className="text-xs text-muted-foreground uppercase tracking-wider">Purity</span>
                <p className="text-foreground font-medium mt-1">{product.purity}</p>
              </div>
            </div>

            {/* Price */}
            <div className="mb-8">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Price</span>
              <p className="text-2xl font-serif text-gold-gradient mt-1">{product.price}</p>
            </div>

            {/* CTA Buttons */}
            <div className="mt-auto space-y-3">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-3 w-full px-6 py-4 bg-gradient-to-r from-primary via-gold-light to-primary text-primary-foreground font-medium rounded-full overflow-hidden transition-all duration-500 hover:shadow-[0_0_30px_rgba(212,175,55,0.4)]"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <Sparkles size={18} />
                <span className="relative z-10">Inquire on WhatsApp</span>
              </a>
              <Link
                href="#contact"
                onClick={onClose}
                className="flex items-center justify-center gap-2 w-full px-6 py-4 border border-border text-foreground font-medium rounded-full transition-all duration-300 hover:bg-secondary"
              >
                Book Appointment
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

function ProductCard({ 
  product, 
  index,
  onSelect
}: { 
  product: typeof products[0]
  index: number
  onSelect: (product: typeof products[0]) => void
}) {
  const [isLiked, setIsLiked] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative cursor-pointer"
      onClick={() => onSelect(product)}
    >
      <motion.div 
        className="relative overflow-hidden rounded-2xl bg-card shadow-lg transition-all duration-500"
        whileHover={{ y: -8 }}
        style={{
          boxShadow: isHovered 
            ? "0 20px 50px -12px rgba(212,175,55,0.25), 0 0 0 1px rgba(212,175,55,0.3)" 
            : "0 4px 20px -4px rgba(0,0,0,0.1)"
        }}
      >
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden">
          <motion.div
            animate={{ scale: isHovered ? 1.1 : 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
            />
          </motion.div>

          {/* Shimmer overlay on hover */}
          <motion.div
            initial={{ x: "-100%", opacity: 0 }}
            animate={{ 
              x: isHovered ? "100%" : "-100%",
              opacity: isHovered ? 1 : 0
            }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
          />

          {/* Like Button */}
          <button
            onClick={(e) => {
              e.stopPropagation()
              setIsLiked(!isLiked)
            }}
            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full glass flex items-center justify-center transition-all duration-300 hover:scale-110"
            aria-label={isLiked ? "Unlike" : "Like"}
          >
            <Heart
              size={18}
              className={`transition-all duration-300 ${
                isLiked ? "fill-red-500 text-red-500 scale-110" : "text-charcoal"
              }`}
            />
          </button>

          {/* Hover overlay with view prompt */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent flex items-end justify-center pb-6"
          >
            <span className="text-white text-sm font-medium tracking-wide px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full">
              View Details
            </span>
          </motion.div>
        </div>

        {/* Content */}
        <div className="p-5">
          <p className="text-xs text-primary uppercase tracking-wider mb-2">
            {categories.find(c => c.id === product.category)?.name}
          </p>
          <h3 className="font-serif text-lg text-foreground mb-2 group-hover:text-gold-gradient transition-all duration-300">
            {product.name}
          </h3>
          <p className="text-sm font-medium text-muted-foreground">
            {product.price}
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function FeaturedCollections() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null)
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.1 })

  const filteredProducts = activeCategory === "all"
    ? products
    : products.filter((p) => p.category === activeCategory)

  return (
    <section id="collections" className="relative py-24 lg:py-32 bg-secondary/30">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="container mx-auto px-6" ref={containerRef}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm tracking-[0.3em] uppercase mb-4 block">
            Exquisite Pieces
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
            Featured <span className="italic text-gold-gradient">Collections</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover our handpicked selection of extraordinary jewellery pieces, 
            each crafted to perfection by our master artisans.
          </p>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mt-6" />
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`group relative px-6 py-2.5 rounded-full text-sm tracking-wide transition-all duration-500 overflow-hidden ${
                activeCategory === category.id
                  ? "bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg shadow-primary/20"
                  : "bg-background text-muted-foreground hover:text-foreground hover:bg-background/80"
              }`}
            >
              {/* Shine effect on hover */}
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <span className="relative z-10">{category.name}</span>
            </button>
          ))}
        </motion.div>

        {/* Products Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {filteredProducts.map((product, index) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              index={index}
              onSelect={setSelectedProduct}
            />
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <Link
            href="/collections"
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-primary via-gold-light to-primary text-primary-foreground font-medium tracking-wide rounded-full overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_rgba(212,175,55,0.4)] hover:scale-105"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            <span className="relative z-10">View All Collections</span>
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="relative z-10"
            >
              →
            </motion.span>
          </Link>
        </motion.div>
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductModal 
            product={selectedProduct} 
            onClose={() => setSelectedProduct(null)} 
          />
        )}
      </AnimatePresence>
    </section>
  )
}
