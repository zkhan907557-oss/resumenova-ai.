import Navbar from '@/components/navbar';
import HeroSection from '@/components/hero';
import FeaturesSection from '@/components/features-section';
import PricingSection from '@/components/pricing-section';
import Footer from '@/components/footer';
import AICharacter from '@/components/ai-character';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <PricingSection />
      <Footer />
      <AICharacter />
    </main>
  );
}
