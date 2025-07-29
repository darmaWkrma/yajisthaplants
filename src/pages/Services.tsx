import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/contexts/i18n";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Service } from "@/types/database";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

const fetchServices = async (): Promise<Service[]> => {
  const { data, error } = await supabase.from("services").select("*").order('id');
  if (error) throw new Error(error.message);
  return data || [];
};

const ServicesPage = () => {
  const { t, language } = useI18n();
  const { data: services, isLoading, isError, refetch } = useQuery({
    queryKey: ["services"],
    queryFn: fetchServices,
    retry: false,
  });

  const formatPrice = (price: number | null) => {
    if (price === null) return t({ en: "Price on request", id: "Harga berdasarkan permintaan" });
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(price);
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-primary">
          {t({ en: "Our Services", id: "Layanan Kami" })}
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          {t({ en: "Solutions tailored for your green spaces.", id: "Solusi yang disesuaikan untuk ruang hijau Anda." })}
        </p>
      </div>

      {isLoading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 3 }).map((_, i) => (
            <Card key={i}>
              <Skeleton className="h-48 w-full" />
              <CardHeader>
                <Skeleton className="h-8 w-3/4" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-5/6" />
              </CardContent>
              <CardFooter>
                <Skeleton className="h-6 w-1/3" />
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : isError ? (
        <div className="text-center py-10">
          <Alert variant="destructive" className="max-w-md mx-auto">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>{t({ en: "Error", id: "Kesalahan" })}</AlertTitle>
            <AlertDescription>
              {t({ en: "Failed to load services data.", id: "Gagal memuat data layanan." })}
            </AlertDescription>
          </Alert>
          <Button onClick={() => refetch()} className="mt-4">
            {t({ en: "Try Again", id: "Coba Lagi" })}
          </Button>
        </div>
      ) : services && services.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card key={service.id} className="flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-xl">
               <img
                src={service.image_url || 'https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=2070&auto=format&fit=crop'}
                alt={language === 'id' ? service.title_id : service.title_en}
                className="w-full h-48 object-cover"
              />
              <CardHeader>
                <CardTitle>{language === 'id' ? service.title_id : service.title_en}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground text-sm">
                  {language === 'id' ? service.description_id : service.description_en}
                </p>
              </CardContent>
              <CardFooter>
                <p className="font-semibold text-lg text-primary">{formatPrice(service.price)}</p>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
            <p className="text-muted-foreground">{t({ en: "No services available at the moment. Please check back later.", id: "Saat ini belum ada layanan yang tersedia. Silakan periksa kembali nanti." })}</p>
        </div>
      )}
    </div>
  );
};

export default ServicesPage;