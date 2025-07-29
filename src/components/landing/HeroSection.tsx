import { useI18n } from "@/contexts/i18n";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { HeroSlide } from "@/types/database";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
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
    queryKey: ["hero_slides"],
    queryFn: fetchHeroSlides,
  });

  if (isLoading) {
    return (
      <section className="relative w-full h-[600px] bg-secondary/30">
        <Skeleton className="w-full h-full" />
      </section>
    );
  }

  return (
    <section className="relative w-full">
      <Carousel
        plugins={[Autoplay({ delay: 5000, stopOnInteraction: true })]}
        className="w-full"
        opts={{ loop: true }}
      >
        <CarouselContent>
          {slides?.map((slide) => (
            <CarouselItem key={slide.id}>
              <div className="relative w-full h-[500px] md:h-[600px]">
                <img
                  src={slide.image_url || 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2071&auto=format&fit=crop'}
                  alt={language === 'id' ? slide.title_id : slide.title_en}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <div className="text-center text-white px-4">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
                      {language === 'id' ? slide.title_id : slide.title_en}
                    </h1>
                    <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto">
                      {language === 'id' ? slide.subtitle_id : slide.subtitle_en}
                    </p>
                    <div className="mt-8">
                      <Button asChild size="lg" className="bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-transform hover:scale-105">
                        <Link to="/contact">{t({ en: "Contact Us Now", id: "Hubungi Kami Sekarang" })}</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 hidden md:flex" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10 hidden md:flex" />
      </Carousel>
    </section>
  );
};

export default HeroSection;