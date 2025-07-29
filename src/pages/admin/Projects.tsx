import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Project } from "@/types/database";
import { columns } from "@/components/admin/projects/Columns";
import { DataTable } from "@/components/admin/projects/DataTable";
import { Skeleton } from "@/components/ui/skeleton";
import { useI18n } from "@/contexts/i18n";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

const fetchProjects = async (): Promise<Project[]> => {
  const { data, error } = await supabase.from("projects").select("*").order("id");
  if (error) throw new Error(error.message);
  return data || [];
};

const AdminProjectsPage = () => {
  const { t } = useI18n();
  const { data: projects, isLoading, isError, refetch } = useQuery({
    queryKey: ["projects"],
    queryFn: fetchProjects,
    retry: false,
  });

  if (isLoading) {
    return (
      <div>
        <h1 className="text-3xl font-bold mb-6">{t({ en: "Manage Projects", id: "Kelola Proyek" })}</h1>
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
            {t({ en: "Failed to load projects data.", id: "Gagal memuat data proyek." })}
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
      <h1 className="text-3xl font-bold mb-6">{t({ en: "Manage Projects", id: "Kelola Proyek" })}</h1>
      <DataTable columns={columns} data={projects || []} />
    </div>
  );
};

export default AdminProjectsPage;