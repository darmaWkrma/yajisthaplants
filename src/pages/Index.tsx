import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/contexts/i18n";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowRight, Leaf, Sprout, Trees } from "lucide-react";
import { CompanyProfile, HeroSlide, Service, Project } from "@/types/database";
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

const fetchFeaturedServices = async (): Promise<Service[]> => {
  const { data, error } = await supabase.from("services").select("*").limit(3);
  if (error) throw new Error(error.message);
  return data || [];
};

const fetchFeaturedProjects = async (): Promise<Project[]> => {
  const { data, error } = await supabase.from("projects").select("*").order('id', { ascending: false }).limit(3);
  if (error) throw new Error(error.message);
  return data || [];
};

const Index = () => {
  const { t, language } = useI18n();
  
  const { data: profile } = useQuery({ queryKey: ["company_profile"], queryFn: fetchCompanyProfile });
  const { data: heroSlides } = useQuery({ queryKey: ["hero_slides"], queryFn: fetchHeroSlides });
  const { data: services, isLoading: isLoadingServices } = useQuery({ queryKey: ["featured_services"], queryFn: fetchFeaturedServices });
  const { data: projects, isLoading: isLoadingProjects } = useQuery({ queryKey: ["featured_projects"], queryFn: fetchFeaturedProjects });

  const getProfileValue = (key: string) => {
    if (!profile || !profile[key]) return '';
    return language === 'id' ? profile[key].value_id : profile[key].value_en;
  }

  return (
    <div className="bg-background text-foreground">
      {/* Hero Section */}
      <Carousel plugins={[Autoplay({ delay: 5000, stopOnInteraction: true })]} className="w-full" opts={{ loop: true }}>
        <CarouselContent>
          {heroSlides && heroSlides.length > 0 ? heroSlides.map((slide) => (
            <CarouselItem key={slide.id}>
              <div className="relative text-center py-36 md:py-56 bg-cover bg-center" style={{ backgroundImage: `url(${slide.image_url || 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1973&auto=format&fit=crop'})` }}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20"></div>
                <div className="relative z-10 container">
                  <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white" style={{ textShadow: '2px 2px 6px rgba(0,0,0,0.6)' }}>{language === 'id' ? slide.title_id : slide.title_en}</h1>
                  <p className="mt-4 text-lg md:text-xl text-gray-200 max-w-3xl mx-auto" style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.6)' }}>{language === 'id' ? slide.subtitle_id : slide.subtitle_en}</p>
                  <div className="mt-8 flex flex-wrap justify-center gap-4">
                    <Button asChild size="lg" className="shadow-lg"><Link to="/services">{t({ en: "Our Services", id: "Layanan Kami" })}</Link></Button>
                    <Button asChild size="lg" variant="secondary"><Link to="/contact">{t({ en: "Contact Us", id: "Hubungi Kami" })}</Link></Button>
                  </div>
                </div>
              </div>
            </CarouselItem>
          )) : (
            <CarouselItem><div className="text-center py-36 md:py-56 bg-secondary/40"><div className="container"><h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-primary">{t({ en: "Welcome", id: "Selamat Datang" })}</h1><p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">{t({ en: "Please add a slide in the admin settings.", id: "Silakan tambahkan slide di pengaturan admin." })}</p></div></div></CarouselItem>
          )}
        </CarouselContent>
        <CarouselPrevious className="absolute left-4 z-20 hidden md:inline-flex" />
        <CarouselNext className="absolute right-4 z-20 hidden md:inline-flex" />
      </Carousel>

      {/* Featured Services Section */}
      <section id="services" className="py-16 md:py-24 bg-secondary/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-primary">{t({en: "Our Featured Services", id: "Layanan Unggulan Kami"})}</h2>
            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">{t({en: "Providing the best solutions for your green space.", id: "Memberikan solusi terbaik untuk ruang hijau Anda."})}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {isLoadingServices ? Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-64 w-full" />) :
              services?.map((service, i) => {
                const icons = [Sprout, Leaf, Trees];
                const Icon = icons[i % icons.length];
                return (
                  <Card key={service.id} className="text-center">
                    <CardHeader><div className="mx-auto bg-primary/10 p-4 rounded-full w-fit"><Icon className="h-8 w-8 text-primary" /></div></CardHeader>
                    <CardContent>
                      <CardTitle className="mb-2">{language === 'id' ? service.title_id : service.title_en}</CardTitle>
                      <CardDescription>{language === 'id' ? service.description_id?.substring(0, 100) : service.description_en?.substring(0, 100)}...</CardDescription>
                    </CardContent>
                  </Card>
                )
              })}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline"><Link to="/services">{t({en: "View All Services", id: "Lihat Semua Layanan"})} <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section id="projects" className="py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-primary">{t({en: "Our Latest Projects", id: "Proyek Terbaru Kami"})}</h2>
            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">{t({en: "A showcase of our passion and expertise.", id: "Pameran semangat dan keahlian kami."})}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {isLoadingProjects ? Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-80 w-full" />) :
              projects?.map((project) => (
                <Link to="/projects" key={project.id} className="group block">
                  <Card className="overflow-hidden h-full">
                    <img src={project.image_url || 'https://images.unsplash.com/photo-1587334274328-64186a80a93d?q=80&w=1974&auto=format&fit=crop'} alt={language === 'id' ? project.title_id : project.title_en} className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105" />
                    <CardHeader>
                      <CardTitle>{language === 'id' ? project.title_id : project.title_en}</CardTitle>
                      <CardDescription>{project.client_name}</CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              ))}
          </div>
           <div className="text-center mt-12">
            <Button asChild size="lg"><Link to="/projects">{t({en: "View Full Portfolio", id: "Lihat Portofolio Lengkap"})} <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-cover bg-center bg-fixed" style={{backgroundImage: "url('https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop')"}}>
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="container text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">{t({en: "Ready to Green Your Space?", id: "Siap Menghijaukan Ruangan Anda?"})}</h2>
          <p className="mt-4 text-lg text-gray-200 max-w-2xl mx-auto">{t({en: "Contact us today for a free consultation and let's bring your green dreams to life.", id: "Hubungi kami hari ini untuk konsultasi gratis dan mari wujudkan impian hijau Anda."})}</p>
          <div className="mt-8">
            <Button asChild size="lg" variant="secondary"><Link to="/contact">{t({en: "Contact Us Now", id: "Hubungi Kami Sekarang"})}</Link></Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;