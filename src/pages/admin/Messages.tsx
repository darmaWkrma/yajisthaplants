import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { ContactSubmission } from "@/types/database";
import { columns } from "@/components/admin/messages/Columns";
import { DataTable } from "@/components/admin/messages/DataTable";
import { Skeleton } from "@/components/ui/skeleton";
import { useI18n } from "@/contexts/i18n";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

const fetchSubmissions = async (): Promise<ContactSubmission[]> => {
  const { data, error } = await supabase.from("contact_submissions").select("*").order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data || [];
};

const AdminMessagesPage = () => {
  const { t } = useI18n();
  const { data: submissions, isLoading, isError, refetch } = useQuery({
    queryKey: ["contact_submissions"],
    queryFn: fetchSubmissions,
    retry: false,
  });

  if (isLoading) {
    return (
      <div>
        <h1 className="text-3xl font-bold mb-6">{t({ en: "Contact Messages", id: "Pesan Kontak" })}</h1>
        <Skeleton className="h-64 w-full" />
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
            {t({ en: "Failed to load messages.", id: "Gagal memuat pesan." })}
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
      <div className="mb-6">
        <h1 className="text-3xl font-bold">{t({ en: "Contact Messages", id: "Pesan Kontak" })}</h1>
        <p className="text-muted-foreground">{t({ en: "View and manage submissions from your contact form.", id: "Lihat dan kelola kiriman dari formulir kontak Anda." })}</p>
      </div>
      <DataTable columns={columns} data={submissions || []} />
    </div>
  );
};

export default AdminMessagesPage;