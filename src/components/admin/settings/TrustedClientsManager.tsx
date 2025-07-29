import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { TrustedClient } from "@/types/database";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { PlusCircle, Edit, Trash, ImageOff } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { showSuccess, showError } from "@/utils/toast";
import { useI18n } from "@/contexts/i18n";
import ClientForm from "./ClientForm";

const fetchTrustedClients = async (): Promise<TrustedClient[]> => {
  const { data, error } = await supabase.from("trusted_clients").select("*").order("created_at");
  if (error) throw new Error(error.message);
  return data || [];
};

const TrustedClientsManager = () => {
  const { t } = useI18n();
  const queryClient = useQueryClient();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<TrustedClient | null>(null);

  const { data: clients, isLoading } = useQuery({
    queryKey: ["trusted_clients"],
    queryFn: fetchTrustedClients,
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      const { error } = await supabase.from("trusted_clients").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      showSuccess(t({ en: "Client deleted successfully!", id: "Klien berhasil dihapus!" }));
      queryClient.invalidateQueries({ queryKey: ["trusted_clients"] });
      queryClient.invalidateQueries({ queryKey: ["trusted_clients_public"] });
      setIsAlertOpen(false);
    },
    onError: (error) => {
      showError(t({ en: "An error occurred", id: "Terjadi kesalahan" }) + `: ${error.message}`);
    },
  });

  const handleOpenForm = (client: TrustedClient | null = null) => {
    setSelectedClient(client);
    setIsFormOpen(true);
  };

  const handleOpenAlert = (client: TrustedClient) => {
    setSelectedClient(client);
    setIsAlertOpen(true);
  };

  if (isLoading) {
    return <Skeleton className="h-48 w-full" />;
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>{t({ en: "Trusted Clients", id: "Klien Terpercaya" })}</CardTitle>
          <CardDescription>{t({ en: "Manage the client logos shown on the homepage.", id: "Kelola logo klien yang ditampilkan di beranda." })}</CardDescription>
        </div>
        <Button onClick={() => handleOpenForm()}><PlusCircle className="mr-2 h-4 w-4" />{t({ en: "Add Client", id: "Tambah Klien" })}</Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {clients?.map((client) => (
            <div key={client.id} className="flex items-center justify-between rounded-lg border p-3">
              <div className="flex items-center gap-4">
                {client.image_url ? (
                  <img src={client.image_url} alt={client.name} className="h-10 w-20 object-contain" />
                ) : (
                  <div className="h-10 w-20 flex items-center justify-center bg-secondary rounded-md">
                    <ImageOff className="h-5 w-5 text-muted-foreground" />
                  </div>
                )}
                <p className="font-medium">{client.name}</p>
              </div>
              <div className="space-x-2">
                <Button variant="ghost" size="icon" onClick={() => handleOpenForm(client)}><Edit className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" onClick={() => handleOpenAlert(client)} className="text-red-600 hover:text-red-700"><Trash className="h-4 w-4" /></Button>
              </div>
            </div>
          ))}
           {clients?.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-4">{t({en: "No clients added yet.", id: "Belum ada klien yang ditambahkan."})}</p>
          )}
        </div>
      </CardContent>

      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{selectedClient ? t({ en: "Edit Client", id: "Ubah Klien" }) : t({ en: "Add New Client", id: "Tambah Klien Baru" })}</DialogTitle></DialogHeader>
          <ClientForm client={selectedClient!} onSuccess={() => setIsFormOpen(false)} />
        </DialogContent>
      </Dialog>

      <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader><AlertDialogTitle>{t({ en: "Are you sure?", id: "Apakah Anda yakin?" })}</AlertDialogTitle><AlertDialogDescription>{t({ en: "This will permanently delete the client.", id: "Ini akan menghapus klien secara permanen." })}</AlertDialogDescription></AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t({ en: "Cancel", id: "Batal" })}</AlertDialogCancel>
            <AlertDialogAction onClick={() => deleteMutation.mutate(selectedClient!.id)} disabled={deleteMutation.isPending} className="bg-destructive hover:bg-destructive/90">{deleteMutation.isPending ? t({ en: "Deleting...", id: "Menghapus..." }) : t({ en: "Delete", id: "Hapus" })}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
};

export default TrustedClientsManager;