"use client";

import { useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { Service } from "@/types/database";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { MoreHorizontal, Edit, Trash } from "lucide-react";
import ServiceForm from "./ServiceForm";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { showSuccess, showError } from "@/utils/toast";
import { useI18n } from "@/contexts/i18n";

const ActionsCell = ({ service }: { service: Service }) => {
  const { t } = useI18n();
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      const { error } = await supabase.from("services").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      showSuccess(t({ en: "Service deleted successfully!", id: "Layanan berhasil dihapus!" }));
      queryClient.invalidateQueries({ queryKey: ["services"] });
      setIsDeleteDialogOpen(false);
    },
    onError: (error) => {
      showError(t({ en: "An error occurred", id: "Terjadi kesalahan" }) + `: ${error.message}`);
    },
  });

  return (
    <>
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>{t({ en: "Actions", id: "Aksi" })}</DropdownMenuLabel>
              <DialogTrigger asChild>
                <DropdownMenuItem>
                  <Edit className="mr-2 h-4 w-4" />
                  {t({ en: "Edit", id: "Ubah" })}
                </DropdownMenuItem>
              </DialogTrigger>
              <AlertDialogTrigger asChild>
                <DropdownMenuItem className="text-red-600">
                  <Trash className="mr-2 h-4 w-4" />
                  {t({ en: "Delete", id: "Hapus" })}
                </DropdownMenuItem>
              </AlertDialogTrigger>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Edit Dialog */}
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>{t({ en: "Edit Service", id: "Ubah Layanan" })}</DialogTitle>
            </DialogHeader>
            <ServiceForm service={service} onSuccess={() => setIsEditDialogOpen(false)} />
          </DialogContent>

          {/* Delete Alert Dialog */}
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>{t({ en: "Are you sure?", id: "Apakah Anda yakin?" })}</AlertDialogTitle>
              <AlertDialogDescription>
                {t({ en: "This action cannot be undone. This will permanently delete the service.", id: "Tindakan ini tidak dapat dibatalkan. Ini akan menghapus layanan secara permanen." })}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>{t({ en: "Cancel", id: "Batal" })}</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => deleteMutation.mutate(service.id)}
                disabled={deleteMutation.isPending}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                {deleteMutation.isPending ? t({ en: "Deleting...", id: "Menghapus..." }) : t({ en: "Delete", id: "Hapus" })}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </Dialog>
    </>
  );
};

export const columns: ColumnDef<Service>[] = [
  {
    accessorKey: "image_url",
    header: "Gambar",
    cell: ({ row }) => {
      const imageUrl = row.getValue("image_url") as string;
      return imageUrl ? <img src={imageUrl} alt={row.original.title_en} className="h-16 w-16 object-cover rounded-md" /> : <div className="h-16 w-16 bg-secondary rounded-md" />;
    },
  },
  {
    accessorKey: "title_id",
    header: "Judul (ID)",
  },
  {
    accessorKey: "title_en",
    header: "Title (EN)",
  },
  {
    accessorKey: "price",
    header: "Harga",
    cell: ({ row }) => {
      const price = parseFloat(row.getValue("price"));
      if (isNaN(price)) return "-";
      const formatted = new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
      }).format(price);
      return <div className="text-right font-medium">{formatted}</div>;
    },
  },
  {
    id: "actions",
    cell: ({ row }) => <ActionsCell service={row.original} />,
  },
];