import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/contexts/i18n";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { PlantCollection } from "@/types/database";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

const fetchPlants = async (): Promise<PlantCollection[]> => {
  const { data, error } = await supabase.from("plant_collections").select("*").order('id');
  if (error) throw new Error(error.message);
  return data || [];
};

const CollectionPage = () => {
  const { t, language } = useI18n();
  const { data: plants, isLoading, isError, refetch } = useQuery({
    queryKey: ["plant_collections"],
    queryFn: fetchPlants,
    retry: false,
  });

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-primary">
          {t({ en: "Our Plant Collection", id: "Koleksi Tanaman Kami" })}
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          {t({ en: "Explore our curated selection of beautiful plants.", id: "Jelajahi pilihan tanaman indah kami yang terkurasi." })}
        </p>
      </div>

      {isLoading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {Array.from({ length: 8 }).map((_, i) => (
            <Card key={i}>
              <Skeleton className="h-48 w-full" />
              <CardHeader>
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </CardHeader>
            </Card>
          ))}
        </div>
      ) : isError ? (
        <div className="text-center py-10">
          <Alert variant="destructive" className="max-w-md mx-auto">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>{t({ en: "Error", id: "Kesalahan" })}</AlertTitle>
            <AlertDescription>
              {t({ en: "Failed to load collection data.", id: "Gagal memuat data koleksi." })}
            </AlertDescription>
          </Alert>
          <Button onClick={() => refetch()} className="mt-4">
            {t({ en: "Try Again", id: "Coba Lagi" })}
          </Button>
        </div>
      ) : plants && plants.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {plants.map((plant) => (
            <Card key={plant.id} className="overflow-hidden group transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <img
                src={plant.image_url || 'https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=2070&auto=format&fit=crop'}
                alt={language === 'id' ? plant.name_id : plant.name_en}
                className="w-full h-56 object-cover"
              />
              <CardHeader>
                <CardTitle>{language === 'id' ? plant.name_id : plant.name_en}</CardTitle>
                <CardDescription>{plant.family}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  {language === 'id' ? plant.description_id : plant.description_en}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
            <p className="text-muted-foreground">{t({ en: "No plants in the collection yet. Please check back later.", id: "Belum ada tanaman dalam koleksi. Silakan periksa kembali nanti." })}</p>
        </div>
      )}
    </div>
  );
};

export default CollectionPage;