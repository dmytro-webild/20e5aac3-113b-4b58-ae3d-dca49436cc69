// AUTO-GENERATED shell by per-section-migrate.
// Section bodies live in the sibling sections/ folder (one file per section).
// Edit those section files directly. Non-block content (wrappers,
// non-inlinable sections) is preserved inline; extracted section blocks
// become component refs.

import React from 'react';
import HeroSection from './HomePage/sections/Hero';
import DienstenSection from './HomePage/sections/Diensten';
import WerkwijzeSection from './HomePage/sections/Werkwijze';
import OverMijSection from './HomePage/sections/OverMij';
import FaqSection from './HomePage/sections/Faq';
import ContactSection from './HomePage/sections/Contact';


import TestimonialsSection from './HomePage/sections/Testimonials';export default function HomePage(): React.JSX.Element {
  return (
    <>
      <HeroSection />

      <DienstenSection />

      <WerkwijzeSection />

      <OverMijSection />
      <TestimonialsSection />

      <FaqSection />

      <ContactSection />
    </>
  );
}