import HeroCanvasAnimation from "@/components/HeroCanvasAnimation";
import ProductSection from "@/components/ProductSection";
import FeatureSection from "@/components/FeatureSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section with Canvas Animation */}
      <HeroCanvasAnimation />

      {/* Product Showcase */}
      <ProductSection />

      {/* Feature Highlights */}
      <FeatureSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
