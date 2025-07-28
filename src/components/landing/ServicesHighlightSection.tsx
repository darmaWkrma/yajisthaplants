import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Service } from "@/types/database";
import { useI18n } from "@/contexts/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Leaf, Sun, Wind } from "lucide-react";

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
    <section className="py-24 bg-white">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark-green">{t({ en: "Our Core Services", id: "Layanan Utama Kami" })}</h2>
          <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
            {t({ en: "We offer a comprehensive range of services to meet all your landscaping needs.", id: "Kami menawarkan rangkaian layanan komprehensif untuk memenuhi semua kebutuhan lanskap Anda." })}
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, index) => (
              <Card key={index} className="text-center p-6">
                <CardHeader className="items-center">
                  <Skeleton className="h-16 w-16 rounded-full" />
                  <Skeleton className="h-8 w-40 mt-4" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-5/6" />
                </CardContent>
              </Card>
            ))
          ) : (
            services?.map((service, index) => {
              const Icon = serviceIcons[index % serviceIcons.length];
              return (
                <Card key={service.id} className="text-center p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                  <CardHeader className="items-center">
                    <div className="bg-primary/10 p-4 rounded-full">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="mt-4">{language === 'id' ? service.title_id : service.title_en}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{language === 'id' ? service.description_id : service.description_en}</p>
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