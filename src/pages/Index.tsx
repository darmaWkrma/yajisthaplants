import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/contexts/i18n";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import { CompanyProfile } from "@/types/database";

const fetchCompanyProfile = async (): Promise<CompanyProfile> => {
  const { data, error } = await supabase.functions.invoke('get-company-profile');
  
  if (error) throw new Error(error.message);

  if (!Array.isArray(data)) {
    console.error("Unexpected data format from edge function:", data);
    return {};
  }

  return data.reduce((acc, item) => {
    acc[item.key] = item;
    return acc;
  }, {} as CompanyProfile);
};

const Index = () => {
  const { t, language } = useI18n();
  const { data: profile, isLoading } = useQuery({
    queryKey: ["company_profile"],
    queryFn: fetchCompanyProfile,
  });

  const getProfileValue = (key: string) => {
    if (!profile || !profile[key]) return '';
    return language === 'id' ? profile[key].value_id : profile[key].value_en;
  }

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16 space-y-12">
        <div className="text-center space-y-4">
          <Skeleton className="h-16 w-3/4 mx-auto" />
          <Skeleton className="h-8 w-1/2 mx-auto" />
          <div className="flex justify-center gap-4">
            <Skeleton className="h-12 w-32" />
            <Skeleton className="h-12 w-32" />
          </div>
        </div>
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
    );
  }

  return (
    <div className="bg-background text-foreground">
      {/* Hero Section */}
      <section 
        className="relative text-center py-20 md:py-36 bg-cover bg-center" 
        style={{ backgroundImage: "url('$$URL_for_IMG_20250103_130704_248.jpg$$')" }}
      >
        <div className="absolute inset-0 bg-black/60"></div> {/* Overlay */}
        <div className="relative z-10 container">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white">
            {getProfileValue('hero_title')}
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-200 max-w-3xl mx-auto">
            {getProfileValue('hero_subtitle')}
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
      </section>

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
    </div>
  );
};

export default Index;