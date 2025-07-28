import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Service } from "@/types/database";
import { columns } from "@/components/admin/services/Columns";
import { DataTable } from "@/components/admin/services/DataTable";
import { Skeleton } from "@/components/ui/skeleton";
import { useI18n } from "@/contexts/i18n";

const fetchServices = async (): Promise<Service[]> => {
  const { data, error } = await supabase.from("services").select("*").order("id");
  if (error) throw new Error(error.message);
  return data || [];
};

const AdminServicesPage = () => {
  const { t } = useI18n();
  const { data: services, isLoading } = useQuery({
    queryKey: ["services"],
    queryFn: fetchServices,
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

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">{t({ en: "Manage Services", id: "Kelola Layanan" })}</h1>
      <DataTable columns={columns} data={services || []} />
    </div>
  );
};

export default AdminServicesPage;