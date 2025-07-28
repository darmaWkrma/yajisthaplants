import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Project } from "@/types/database";
import { columns } from "@/components/admin/projects/Columns";
import { DataTable } from "@/components/admin/projects/DataTable";
import { Skeleton } from "@/components/ui/skeleton";
import { useI18n } from "@/contexts/i18n";

const fetchProjects = async (): Promise<Project[]> => {
  const { data, error } = await supabase.from("projects").select("*").order("id");
  if (error) throw new Error(error.message);
  return data || [];
};

const AdminProjectsPage = () => {
  const { t } = useI18n();
  const { data: projects, isLoading } = useQuery({
    queryKey: ["projects"],
    queryFn: fetchProjects,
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

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">{t({ en: "Manage Projects", id: "Kelola Proyek" })}</h1>
      <DataTable columns={columns} data={projects || []} />
    </div>
  );
};

export default AdminProjectsPage;