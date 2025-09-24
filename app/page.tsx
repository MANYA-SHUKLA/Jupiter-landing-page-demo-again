import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { ProductPreview } from "@/components/product-preview"
import { TrustedBy } from "@/components/trusted-by"
import { FeatureSection } from "@/components/feature-section"
import { DataOwnershipSection } from "@/components/data-ownership-section"
import { IndustrySolutions } from "@/components/industry-solutions"
import { WhyChooseUs } from "@/components/why-choose-us"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <ProductPreview />
      <TrustedBy />
      <FeatureSection />
      <DataOwnershipSection />
      <IndustrySolutions />
      <WhyChooseUs />
    </main>
  )
}
