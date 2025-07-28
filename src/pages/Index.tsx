import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/contexts/i18n";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Instagram, Facebook, Youtube } from "lucide-react";
import { CompanyProfile, HeroSlide } from "@/types/database";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const fetchCompanyProfile = async (): Promise<CompanyProfile> => {
  const { data, error } = await supabase.from("company_profile").select("key, value_en, value_id");
  if (error) throw new Error(error.message);
  return data.reduce((acc, item) => {
    acc[item.key] = item;
    return acc;
  }, {} as CompanyProfile);
};

const fetchHeroSlides = async (): Promise<HeroSlide[]> => {
  const { data, error } = await supabase.from("hero_slides").select("*").eq('is_active', true).order("sort_order");
  if (error) throw new Error(error.message);
  return data || [];
};

const Index = () => {
  const { t, language } = useI18n();
  
  const { data: profile, isLoading: isLoadingProfile } = useQuery({
    queryKey: ["company_profile"],
    queryFn: fetchCompanyProfile,
  });

  const { data: heroSlides, isLoading: isLoadingSlides } = useQuery({
    queryKey: ["hero_slides"],
    queryFn: fetchHeroSlides,
  });

  const getProfileValue = (key: string) => {
    if (!profile || !profile[key]) return '';
    return language === 'id' ? profile[key].value_id : profile[key].value_en;
  }
  
  const getSocialUrl = (key: string) => {
    if (!profile || !profile[key]) return '';
    return profile[key].value_en; // Social URLs are not translated
  }

  const socialLinks = [
    { key: 'social_instagram', icon: Instagram, label: 'Instagram' },
    { key: 'social_facebook', icon: Facebook, label: 'Facebook' },
    { key: 'social_tiktok', icon: Youtube, label: 'TikTok' },
  ];

  const isLoading = isLoadingProfile || isLoadingSlides;

  if (isLoading) {
    return (
      <div className="space-y-12">
        <Skeleton className="h-[50vh] w-full" />
        <div className="container py-16 space-y-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <Skeleton className="h-96 w-full" />
            <div className="space-y-4">
              <Skeleton className="h-10 w-1/3" />
              <Skeleton className="h-6 w-full" />
              <Skeleton className="h-6 w-full" />
              <Skeleton className="h-6 w-4/5" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background text-foreground">
      {/* Hero Section */}
      <Carousel
        plugins={[Autoplay({ delay: 5000, stopOnInteraction: true })]}
        className="w-full"
        opts={{ loop: true }}
      >
        <CarouselContent>
          {heroSlides && heroSlides.length > 0 ? heroSlides.map((slide) => (
            <CarouselItem key={slide.id}>
              <div
                className="relative text-center py-36 md:py-56 bg-cover bg-center"
                style={{ backgroundImage: `url(${slide.image_url || 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1973&auto=format&fit=crop'})` }}
              >
                <div className="absolute inset-0 bg-black/60"></div>
                <div className="relative z-10 container">
                  <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white">
                    {language === 'id' ? slide.title_id : slide.title_en}
                  </h1>
                  <p className="mt-4 text-lg md:text-xl text-gray-200 max-w-3xl mx-auto">
                    {language === 'id' ? slide.subtitle_id : slide.subtitle_en}
                  </p>
                  <div className="mt-8 flex flex-wrap justify-center gap-4">
                    <Button asChild size="lg" className="shadow-lg">
                      <Link to="/services">{t({ en: "Our Services", id: "Layanan Kami" })}</Link>
                    </Button>
                    <Button asChild size="lg" variant="secondary">
                      <Link to="/contact">{t({ en: "Contact Us", id: "Hubungi Kami" })}</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </CarouselItem>
          )) : (
            <CarouselItem>
              <div className="text-center py-36 md:py-56 bg-secondary/40">
                <div className="container">
                  <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-primary">
                    {t({ en: "Welcome", id: "Selamat Datang" })}
                  </h1>
                  <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
                    {t({ en: "Please add a slide in the admin settings.", id: "Silakan tambahkan slide di pengaturan admin." })}
                  </p>
                </div>
              </div>
            </CarouselItem>
          )}
        </CarouselContent>
        <CarouselPrevious className="absolute left-4 z-20 hidden md:inline-flex" />
        <CarouselNext className="absolute right-4 z-20 hidden md:inline-flex" />
      </Carousel>

      {/* About Us Section */}
      <section id="about" className="py-16 md:py-24">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              {getProfileValue('about_us_title')}
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              {getProfileValue('about_us_content')}
            </p>
          </div>
          <div className="order-1 md:order-2">
            <img
              src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1973&auto=format&fit=crop"
              alt="Lush green plants in a garden"
              className="rounded-lg shadow-xl aspect-square object-cover"
            />
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24 bg-secondary/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">{t({en: "Why Choose Us?", id: "Kenapa Memilih Kami?"})}</h2>
            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">{t({en: "We provide the best quality and service for your green needs.", id: "Kami memberikan kualitas dan layanan terbaik untuk kebutuhan hijau Anda."})}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><CheckCircle className="text-primary"/> {t({en: "Quality Plants", id: "Tanaman Berkualitas"})}</CardTitle>
              </CardHeader>
              <CardContent>{t({en: "Handpicked and healthy plants for your home and garden.", id: "Tanaman pilihan dan sehat untuk rumah dan taman Anda."})}</CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><CheckCircle className="text-primary"/> {t({en: "Expert Team", id: "Tim Ahli"})}</CardTitle>
              </CardHeader>
              <CardContent>{t({en: "Our team consists of experienced gardening and landscaping professionals.", id: "Tim kami terdiri dari para profesional berpengalaman di bidang pertamanan."})}</CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><CheckCircle className="text-primary"/> {t({en: "Customer Satisfaction", id: "Kepuasan Pelanggan"})}</CardTitle>
              </CardHeader>
              <CardContent>{t({en: "We prioritize your satisfaction and provide excellent after-sales support.", id: "Kami memprioritaskan kepuasan Anda dan memberikan dukungan purna jual yang sangat baik."})}</CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Follow Us Section */}
      <section className="py-16 md:py-24">
        <div className="container text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            {t({ en: "Follow Our Journey", id: "Ikuti Perjalanan Kami" })}
          </h2>
          <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
            {t({ en: "Connect with us on social media for the latest updates and inspirations.", id: "Terhubung dengan kami di media sosial untuk pembaruan dan inspirasi terbaru." })}
          </p>
          <div className="mt-8 flex justify-center items-center flex-wrap gap-4">
            {socialLinks.map((social) => {
              const url = getSocialUrl(social.key);
              if (url && url !== `https://${social.label.toLowerCase()}.com`) {
                return (
                  <Button asChild key={social.key} variant="outline" size="lg">
                    <a href={url} target="_blank" rel="noopener noreferrer">
                      <social.icon className="mr-2 h-5 w-5" />
                      {social.label}
                    </a>
                  </Button>
                );
              }
              return null;
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;