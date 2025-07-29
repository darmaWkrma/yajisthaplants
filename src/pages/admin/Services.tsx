import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Service } from "@/types/database";
import { columns } from "@/components/admin/services/Columns";
import { DataTable } from "@/components/admin/services/DataTable";
import { Skeleton } from "@/components/ui/skeleton";
import { useI18n } from "@/contexts/i18n";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

const fetchServices = async (): Promise<Service[]> => {
  const { data, error } = await supabase.from("services").select("*").order("id");
  if (error) throw new Error(error.message);
  return data || [];
};

const AdminServicesPage = () => {
  const { t } = useI18n();
  const { data: services, isLoading, isError, refetch } = useQuery({
    queryKey: ["services"],
    queryFn: fetchServices,
    retry: false, // Menonaktifkan percobaan ulang otomatis agar kita bisa mengontrolnya
  });

  if (isLoading) {
    return (
      <div>
        <h1 className="text-3xl font-bold mb-6">{t({ en: "Manage Services", id: "Kelola Layanan" })}</h1>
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
            {t({ en: "Failed to load services data.", id: "Gagal memuat data layanan." })}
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
      <h1 className="text-3xl font-bold mb-6">{t({ en: "Manage Services", id: "Kelola Layanan" })}</h1>
      <DataTable columns={columns} data={services || []} />
    </div>
  );
};

export default AdminServicesPage;