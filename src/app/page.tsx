import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhoWeAreSection } from "@/components/sections/WhoWeAreSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { FunFactsSection } from "@/components/sections/FunFactsSection";
import { HowWeWorkSection } from "@/components/sections/HowWeWorkSection";
import { WhatWeDoSection } from "@/components/sections/WhatWeDoSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { TeamDivisionsSection } from "@/components/sections/TeamDivisionsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { ContactStripSection } from "@/components/sections/ContactStripSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WhoWeAreSection />
      <FeaturesSection />
      <FunFactsSection />
      <HowWeWorkSection />
      <WhatWeDoSection />
      <TestimonialsSection />
      <TeamDivisionsSection />
      <FaqSection />
      <BlogSection />
      <ContactStripSection />
    </>
  );
}
