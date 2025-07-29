import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Service } from "@/types/database";
import { useI18n } from "@/contexts/i18n";
import { Skeleton } from "@/components/ui/skeleton";
import { Leaf, Sun, Wind } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const fetchServices = async (): Promise<Service[]> => {
  const { data, error } = await supabase.from("services").select("*").limit(3);
  if (error) throw new Error(error.message);
  return data || [];
};

const serviceIcons = [
  Leaf,
  Sun,
  Wind,
];

const ServicesHighlightSection = () => {
  const { t, language } = useI18n();
  const { data: services, isLoading } = useQuery({
    queryKey: ["highlighted_services"],
    queryFn: fetchServices,
  });

  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">{t({ en: "Our Core Services", id: "Layanan Utama Kami" })}</h2>
          <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
            {t({ en: "We offer a comprehensive range of services to meet all your landscaping needs.", id: "Kami menawarkan rangkaian layanan komprehensif untuk memenuhi semua kebutuhan lanskap Anda." })}
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, index) => (
              <Card key={index} className="p-6">
                <Skeleton className="h-12 w-12 rounded-lg mb-4" />
                <Skeleton className="h-8 w-40 mt-4 mb-2" />
                <Skeleton className="h-4 w-full mb-1" />
                <Skeleton className="h-4 w-5/6" />
              </Card>
            ))
          ) : (
            services?.map((service, index) => {
              const Icon = serviceIcons[index % serviceIcons.length];
              return (
                <Card key={service.id} className="p-6 text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-2">
                  <div className="inline-block bg-primary/10 p-4 rounded-full mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl font-semibold mb-2">{language === 'id' ? service.title_id : service.title_en}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{language === 'id' ? service.description_id : service.description_en}</p>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
};

export default ServicesHighlightSection;