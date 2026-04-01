import { useEffect, useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Loader from '@/components/loaders/Loader';
import HeroSection from '@/sections/hero/HeroSection';
import TrustBar from '@/sections/hero/TrustBar';
import AboutSection from '@/sections/about/AboutSection';
import ProgramsSection from '@/sections/programs/ProgramsSection';
import TrainersSection from '@/sections/trainers/TrainersSection';
import TestimonialsSection from '@/sections/testimonials/TestimonialsSection';
import PricingSection from '@/sections/pricing/PricingSection';
import GallerySection from '@/sections/gallery/GallerySection';
import ContactSection from '@/sections/contact/ContactSection';
import FinalCTA from '@/sections/contact/FinalCTA';
import WhatsAppFloat from '@/components/ui/WhatsAppFloat';
import CursorFollower from '@/components/effects/CursorFollower';

export default function Home() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Loader isLoading={loading} />
      {!loading && (
        <>
          <CursorFollower />
          <Navbar />
          <main>
            <HeroSection />
            <TrustBar />
            <AboutSection />
            <ProgramsSection />
            <TrainersSection />
            <TestimonialsSection />
            <PricingSection />
            <GallerySection />
            <ContactSection />
            <FinalCTA />
          </main>
          <Footer />
          <WhatsAppFloat />
        </>
      )}
    </>
  );
}