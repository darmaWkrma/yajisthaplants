import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { PlantCollection } from "@/types/database";
import { useI18n } from "@/contexts/i18n";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "../ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const fetchPlants = async (): Promise<PlantCollection[]> => {
  const { data, error } = await supabase.from("plant_collections").select("*").limit(4).order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data || [];
};

const CollectionHighlightSection = () => {
  const { t, language } = useI18n();
  const { data: plants, isLoading } = useQuery({
    queryKey: ["highlighted_plants"],
    queryFn: fetchPlants,
  });

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">{t({ en: "From Our Collection", id: "Dari Koleksi Kami" })}</h2>
          <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
            {t({ en: "A glimpse into our diverse and beautiful plant collection.", id: "Sekilas tentang koleksi tanaman kami yang beragam dan indah." })}
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, index) => (
              <Card key={index}>
                <Skeleton className="h-48 w-full" />
                <CardHeader>
                  <Skeleton className="h-8 w-3/4" />
                </CardHeader>
              </Card>
            ))
          ) : (
            plants?.map((plant) => (
              <Card key={plant.id} className="overflow-hidden group">
                <img
                  src={plant.image_url || 'https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=2070&auto=format&fit=crop'}
                  alt={language === 'id' ? plant.name_id : plant.name_en}
                  className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <CardHeader>
                  <CardTitle className="text-xl">{language === 'id' ? plant.name_id : plant.name_en}</CardTitle>
                </CardHeader>
              </Card>
            ))
          )}
        </div>
        <div className="text-center mt-12">
            <Button asChild size="lg">
                <Link to="/collection">
                    {t({ en: "View Full Collection", id: "Lihat Koleksi Lengkap" })}
                    <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </Button>
        </div>
      </div>
    </section>
  );
};

export default CollectionHighlightSection;