import { useEffect } from "react";

import DefaultLayout from "@/layouts/default";
import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import AboutSection from "@/components/sections/AboutSection";
import GallerySection from "@/components/sections/GallerySection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ContactSection from "@/components/sections/ContactSection";
import { buildPageMetadata, applyPageMetadata } from "@/utils/seo";
import { siteContent } from "@/constants/siteContent";

export default function IndexPage() {
  useEffect(() => {
    const metadata = buildPageMetadata(siteContent.seo);

    applyPageMetadata(metadata);
  }, []);

  return (
    <DefaultLayout>
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <GallerySection />
      <TestimonialsSection />
      <ContactSection />
      <p className="sr-only">
        Jasa Sumur Bor Depok, Pengeboran Air Tanah, Sanyo Depok, Deep Well
        Drilling Indonesia
      </p>
    </DefaultLayout>
  );
}
