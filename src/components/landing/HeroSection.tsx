import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { HeroSlide } from "@/types/database";
import { useI18n } from "@/contexts/i18n";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Skeleton } from "../ui/skeleton";

const fetchHeroSlides = async (): Promise<HeroSlide[]> => {
  const { data, error } = await supabase
    .from("hero_slides")
    .select("*")
    .eq("is_active", true)
    .order("sort_order");
  if (error) throw new Error(error.message);
  return data || [];
};

const HeroSection = () => {
  const { t, language } = useI18n();
  const { data: slides, isLoading } = useQuery({
    queryKey: ["hero_slides_public"],
    queryFn: fetchHeroSlides,
  });

  if (isLoading) {
    return <Skeleton className="w-full h-[500px] md:h-[600px]" />;
  }

  if (!slides || slides.length === 0) {
    return (
      <section className="relative bg-cover bg-center text-white py-32 md:py-48" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542992234-636b46b33051?q=80&w=2070&auto=format&fit=crop')" }}>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative container mx-auto text-center z-10 px-4">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight">Landscape & Gardening</h1>
          <p className="mt-4 text-base sm:text-lg md:text-xl max-w-3xl mx-auto text-gray-200">We design, build, and maintain beautiful, sustainable outdoor spaces.</p>
        </div>
      </section>
    );
  }

  return (
    <Carousel
      className="w-full"
      plugins={[Autoplay({ delay: 5000, stopOnInteraction: true })]}
      opts={{ loop: true }}
    >
      <CarouselContent>
        {slides.map((slide) => (
          <CarouselItem key={slide.id}>
            <section
              className="relative bg-cover bg-center text-white py-32 md:py-48"
              style={{ backgroundImage: `url(${slide.image_url || 'https://images.unsplash.com/photo-1542992234-636b46b33051?q=80&w=2070&auto=format&fit=crop'})` }}
            >
              <div className="absolute inset-0 bg-black/50"></div>
              <div className="relative container mx-auto text-center z-10 px-4">
                <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight">
                  {language === 'id' ? slide.title_id : slide.title_en}
                </h1>
                <p className="mt-4 text-base sm:text-lg md:text-xl max-w-3xl mx-auto text-gray-200">
                  {language === 'id' ? slide.subtitle_id : slide.subtitle_en}
                </p>
                <div className="mt-8">
                  <Button
                    asChild
                    size="lg"
                    className="bg-brand-yellow text-brand-dark-green font-bold hover:bg-brand-yellow/90 transition-transform hover:scale-105"
                  >
                    <Link to="/contact">{t({ en: "Contact Us Now", id: "Hubungi Kami Sekarang" })}</Link>
                  </Button>
                </div>
              </div>
            </section>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="absolute left-4 text-white hidden sm:inline-flex" />
      <CarouselNext className="absolute right-4 text-white hidden sm:inline-flex" />
    </Carousel>
  );
};

export default HeroSection;