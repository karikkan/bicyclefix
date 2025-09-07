
'use client';

import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import AboutSection from '@/components/AboutSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import ContactSection from '@/components/ContactSection';
import LocationSection from '@/components/LocationSection';
import Footer from '@/components/Footer';
import StoreSection from '@/components/storeSection';
import ServicePackagesSection from '@/components/servicePackages';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <ServicePackagesSection />
      <TestimonialsSection />
      <ContactSection />
      <StoreSection />
      <LocationSection />
      <Footer />
    </div>
  );
}
