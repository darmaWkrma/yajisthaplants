import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { PlantCollection } from "@/types/database";
import { columns } from "@/components/admin/collection/Columns";
import { DataTable } from "@/components/admin/collection/DataTable";
import { Skeleton } from "@/components/ui/skeleton";
import { useI18n } from "@/contexts/i18n";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

const fetchPlants = async (): Promise<PlantCollection[]> => {
  const { data, error } = await supabase.from("plant_collections").select("*").order("id");
  if (error) throw new Error(error.message);
  return data || [];
};

const AdminCollectionPage = () => {
  const { t } = useI18n();
  const { data: plants, isLoading, isError, refetch } = useQuery({
    queryKey: ["plant_collections"],
    queryFn: fetchPlants,
    retry: false,
  });

  if (isLoading) {
    return (
      <div>
        <h1 className="text-3xl font-bold mb-6">{t({ en: "Manage Collection", id: "Kelola Koleksi" })}</h1>
        <div className="space-y-4">
          <Skeleton className="h-10 w-48 self-end" />
          <Skeleton className="h-48 w-full" />
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container mx-auto text-center py-10">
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
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">{t({ en: "Manage Collection", id: "Kelola Koleksi" })}</h1>
      <DataTable columns={columns} data={plants || []} />
    </div>
  );
};

export default AdminCollectionPage;