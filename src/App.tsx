/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import HeroSection from "./components/HeroSection";
import InclusionsSection from "./components/InclusionsSection";
import CarouselSection from "./components/CarouselSection";
import OfferSection from "./components/OfferSection";
import SupportSection from "./components/SupportSection";
import FaqSection from "./components/FaqSection";
import Footer from "./components/Footer";
import { Analytics } from "@vercel/analytics/react";

export default function App() {
  return (
    <div className="min-h-screen bg-[#F7F3EE] font-sans antialiased text-brand-text-dark select-none">
      {/* Hero / First Fold */}
      <HeroSection />

      {/* Section 2 - Inclusions Checklist */}
      <InclusionsSection />

      {/* Section 3 - Carousel of Previews */}
      <CarouselSection />

      {/* Section 4 - Pricing and Offer Card */}
      <OfferSection />

      {/* Section 5 - Support and Trust */}
      <SupportSection />

      {/* Section 6 - Accordion FAQ */}
      <FaqSection />

      {/* Footer */}
      <Footer />

      {/* Vercel Analytics */}
      <Analytics />
    </div>
  );
}
