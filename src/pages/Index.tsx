import HeroSection from "@/components/landing/HeroSection";
import ClientTrustSection from "@/components/landing/ClientTrustSection";
import AboutSection from "@/components/landing/AboutSection";
import VideoSection from "@/components/landing/VideoSection";
import ServicesHighlightSection from "@/components/landing/ServicesHighlightSection";
import TestimonialSection from "@/components/landing/TestimonialSection";
import FaqSection from "@/components/landing/FaqSection";

const Index = () => {
  return (
    <>
      <HeroSection />
      <ClientTrustSection />
      <AboutSection />
      <ServicesHighlightSection />
      <VideoSection />
      <TestimonialSection />
      <FaqSection />
    </>
  );
};

export default Index;