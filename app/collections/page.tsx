"use client"

import { useState, useRef } from "react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Heart, Search, SlidersHorizontal, ChevronDown, ArrowLeft } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductDetailModal } from "@/components/product-detail-modal"

const categories = [
  { id: "all", name: "All Collections" },
  { id: "necklaces", name: "Necklaces" },
  { id: "rings", name: "Rings" },
  { id: "earrings", name: "Earrings" },
  { id: "bangles", name: "Bangles" },
  { id: "diamonds", name: "Diamond Jewellery" },
  { id: "bridal", name: "Bridal Sets" },
]

const sortOptions = [
  { id: "featured", name: "Featured" },
  { id: "price-low", name: "Price: Low to High" },
  { id: "price-high", name: "Price: High to Low" },
  { id: "newest", name: "Newest First" },
]

const allProducts = [
  { id: 1, name: "Royal Kundan Necklace", category: "necklaces", price: "₹2,45,000", priceValue: 245000, image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80" },
  { id: 2, name: "Diamond Solitaire Ring", category: "rings", price: "₹1,85,000", priceValue: 185000, image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80" },
  { id: 3, name: "Chandelier Earrings", category: "earrings", price: "₹95,000", priceValue: 95000, image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80" },
  { id: 4, name: "Temple Gold Bangles", category: "bangles", price: "₹3,20,000", priceValue: 320000, image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&q=80" },
  { id: 5, name: "Princess Cut Diamond", category: "diamonds", price: "₹5,50,000", priceValue: 550000, image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&q=80" },
  { id: 6, name: "Complete Bridal Set", category: "bridal", price: "₹12,00,000", priceValue: 1200000, image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80" },
  { id: 7, name: "Antique Gold Necklace", category: "necklaces", price: "₹1,75,000", priceValue: 175000, image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=600&q=80" },
  { id: 8, name: "Emerald Statement Ring", category: "rings", price: "₹2,25,000", priceValue: 225000, image: "https://images.unsplash.com/photo-1608042314453-ae338d80c427?w=600&q=80" },
  { id: 9, name: "Pearl Drop Earrings", category: "earrings", price: "₹65,000", priceValue: 65000, image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=600&q=80" },
  { id: 10, name: "Designer Gold Bangles", category: "bangles", price: "₹2,80,000", priceValue: 280000, image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&q=80" },
  { id: 11, name: "Diamond Tennis Bracelet", category: "diamonds", price: "₹4,25,000", priceValue: 425000, image: "https://images.unsplash.com/photo-1601821765780-754fa98637c1?w=600&q=80" },
  { id: 12, name: "Traditional Bridal Choker", category: "bridal", price: "₹8,50,000", priceValue: 850000, image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=600&q=80" },
]

function ProductCard({ 
  product, 
  index,
  onSelect 
}: { 
  product: typeof allProducts[0]
  index: number
  onSelect: (product: typeof allProducts[0]) => void 
}) {
  const [isLiked, setIsLiked] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group cursor-pointer"
      onClick={() => onSelect(product)}
    >
      <div className="relative overflow-hidden rounded-2xl bg-card shadow-lg transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10">
        <div className="relative aspect-[3/4] overflow-hidden">
          <motion.div
            animate={{ scale: isHovered ? 1.1 : 1 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0"
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: isHovered ? "100%" : "-100%" }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
          />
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
                isLiked ? "fill-red-500 text-red-500" : "text-charcoal"
              }`}
            />
          </button>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            className="absolute inset-0 rounded-2xl border-2 border-primary/50 pointer-events-none"
          />
        </div>
        <div className="p-5">
          <p className="text-xs text-primary uppercase tracking-wider mb-2">
            {categories.find(c => c.id === product.category)?.name}
          </p>
          <h3 className="font-serif text-lg text-foreground mb-2 group-hover:text-gold-gradient transition-all">
            {product.name}
          </h3>
          <p className="text-xl font-medium text-foreground">{product.price}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function CollectionsPage() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("featured")
  const [priceRange, setPriceRange] = useState([0, 1500000])
  const [showFilters, setShowFilters] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<typeof allProducts[0] | null>(null)
  
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.1 })

  const filteredProducts = allProducts
    .filter(p => activeCategory === "all" || p.category === activeCategory)
    .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .filter(p => p.priceValue >= priceRange[0] && p.priceValue <= priceRange[1])
    .sort((a, b) => {
      if (sortBy === "price-low") return a.priceValue - b.priceValue
      if (sortBy === "price-high") return b.priceValue - a.priceValue
      return 0
    })

  return (
    <>
      <Header />
      <main className="min-h-screen pt-24">
        {/* Hero Banner */}
        <section className="relative h-64 md:h-80 overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=1920&q=80"
            alt="Collections banner"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/60" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-4"
              >
                Our <span className="italic text-gold-gradient">Collections</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-white/70"
              >
                Discover the perfect piece for every occasion
              </motion.p>
            </div>
          </div>
        </section>

        {/* Filters & Products */}
        <section className="py-12" ref={containerRef}>
          <div className="container mx-auto px-6">
            {/* Back link */}
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft size={16} />
              Back to Home
            </Link>

            {/* Search & Filter Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              className="flex flex-col lg:flex-row gap-4 mb-8"
            >
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <input
                  type="text"
                  placeholder="Search collections..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-card border border-border rounded-full text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              {/* Sort Dropdown */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none px-6 py-3 pr-12 bg-card border border-border rounded-full text-foreground focus:outline-none focus:border-primary transition-colors cursor-pointer"
                >
                  {sortOptions.map(option => (
                    <option key={option.id} value={option.id}>{option.name}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" size={18} />
              </div>

              {/* Filter Toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-6 py-3 bg-card border border-border rounded-full text-foreground hover:border-primary transition-colors"
              >
                <SlidersHorizontal size={18} />
                Filters
              </button>
            </motion.div>

            {/* Expanded Filters */}
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-8 p-6 bg-card rounded-2xl border border-border"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Price Range */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-3">
                      Price Range
                    </label>
                    <div className="flex items-center gap-4">
                      <input
                        type="range"
                        min="0"
                        max="1500000"
                        step="50000"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                        className="flex-1 accent-primary"
                      />
                      <span className="text-sm text-muted-foreground whitespace-nowrap">
                        Up to ₹{(priceRange[1] / 100000).toFixed(1)}L
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Category Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="flex flex-wrap gap-3 mb-10"
            >
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-5 py-2.5 rounded-full text-sm tracking-wide transition-all duration-300 ${
                    activeCategory === category.id
                      ? "bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg shadow-primary/20"
                      : "bg-card text-muted-foreground hover:text-foreground border border-border hover:border-primary/30"
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </motion.div>

            {/* Results Count */}
            <p className="text-muted-foreground mb-6">
              Showing {filteredProducts.length} {filteredProducts.length === 1 ? "piece" : "pieces"}
            </p>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={index}
                  onSelect={setSelectedProduct}
                />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-20">
                <p className="text-muted-foreground text-lg">No pieces found matching your criteria.</p>
                <button
                  onClick={() => {
                    setActiveCategory("all")
                    setSearchQuery("")
                    setPriceRange([0, 1500000])
                  }}
                  className="mt-4 text-primary hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  )
}
