import { Hero } from "@/components/home/Hero";
import { CategoryShowcase } from "@/components/home/CategoryShowcase";
import { SignatureCarousel } from "@/components/home/SignatureCarousel";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { WhoWeServe } from "@/components/home/WhoWeServe";
import { BrandPartners } from "@/components/home/BrandPartners";
import { AboutIntro } from "@/components/home/AboutIntro";
import { DistributionTeaser } from "@/components/home/DistributionTeaser";
import { ContactCTA } from "@/components/home/ContactCTA";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 min-h-screen bg-background">
      <main id="main-content" className="flex-1">
        <Hero />
        <CategoryShowcase />
        <SignatureCarousel />
        <FeaturedProducts />
        <WhoWeServe />
        <BrandPartners />
        <AboutIntro />
        <DistributionTeaser />
        <ContactCTA />
      </main>
    </div>
  );
}