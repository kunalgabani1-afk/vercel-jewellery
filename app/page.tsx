import { Header } from "@/components/header"
import { HeroSlider } from "@/components/hero-slider"
import { AboutSection } from "@/components/about-section"
import { FeaturedCollections } from "@/components/featured-collections"
import { GoldRatesSection } from "@/components/gold-rates-section"
import { CustomJewellerySection } from "@/components/custom-jewellery-section"
import { CertificationsSection } from "@/components/certifications-section"
import { ReviewsSection } from "@/components/reviews-section"
import { GallerySection } from "@/components/gallery-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSlider />
      <AboutSection />
      <FeaturedCollections />
      <GoldRatesSection />
      <CustomJewellerySection />
      <CertificationsSection />
      <ReviewsSection />
      <GallerySection />
      <ContactSection />
      <Footer />
    </main>
  )
}
