'use client';

import PricingSection from '@/components/pricing-section';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';

export default function PricingPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-16">
        <PricingSection />
      </div>
      <Footer />
    </div>
  );
}
