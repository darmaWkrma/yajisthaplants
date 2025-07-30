import HeroSection from "@/components/landing/HeroSection";
import ClientTrustSection from "@/components/landing/ClientTrustSection";
import AboutSection from "@/components/landing/AboutSection";
import ServicesHighlightSection from "@/components/landing/ServicesHighlightSection";
import TestimonialSection from "@/components/landing/TestimonialSection";
import VisionMissionSection from "@/components/landing/VisionMissionSection";
import CollectionHighlightSection from "@/components/landing/CollectionHighlightSection";

const Index = () => {
  return (
    <>
      <HeroSection />
      <ClientTrustSection />
      <AboutSection />
      <VisionMissionSection />
      <ServicesHighlightSection />
      <CollectionHighlightSection />
      <TestimonialSection />
    </>
  );
};

export default Index;