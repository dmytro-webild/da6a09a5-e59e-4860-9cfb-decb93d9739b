import React from 'react';
import StaffingSection from './HomePage/sections/Staffing';
import FloralSection from './HomePage/sections/Floral';
import PortfolioSection from './HomePage/sections/Portfolio';
import TestimonialsSection from './HomePage/sections/Testimonials';
import ContactSection from './HomePage/sections/Contact';

import HeroGallerySection from './HomePage/sections/HeroGallery';
import HamsaLuxeTextSection from './HomePage/sections/HamsaLuxeText';

export default function HomePage(): React.JSX.Element {
  return (
    <>
      <HeroGallerySection />

      <StaffingSection />

      <FloralSection />
      <HamsaLuxeTextSection />

      <PortfolioSection />

      <TestimonialsSection />

      <ContactSection />
    </>
  );
}