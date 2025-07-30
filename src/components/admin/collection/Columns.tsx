"use client";

import { useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { PlantCollection } from "@/types/database";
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
import CollectionForm from "./CollectionForm";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { showSuccess, showError } from "@/utils/toast";
import { useI18n } from "@/contexts/i18n";

const ActionsCell = ({ plant }: { plant: PlantCollection }) => {
  const { t } = useI18n();
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      const { error } = await supabase.from("plant_collections").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      showSuccess(t({ en: "Plant deleted successfully!", id: "Tanaman berhasil dihapus!" }));
      queryClient.invalidateQueries({ queryKey: ["plant_collections"] });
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

          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>{t({ en: "Edit Plant", id: "Ubah Tanaman" })}</DialogTitle>
            </DialogHeader>
            <CollectionForm plant={plant} onSuccess={() => setIsEditDialogOpen(false)} />
          </DialogContent>

          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>{t({ en: "Are you sure?", id: "Apakah Anda yakin?" })}</AlertDialogTitle>
              <AlertDialogDescription>
                {t({ en: "This action cannot be undone. This will permanently delete the plant.", id: "Tindakan ini tidak dapat dibatalkan. Ini akan menghapus tanaman secara permanen." })}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>{t({ en: "Cancel", id: "Batal" })}</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => deleteMutation.mutate(plant.id)}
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

export const columns: ColumnDef<PlantCollection>[] = [
  {
    accessorKey: "image_url",
    header: "Gambar",
    cell: ({ row }) => {
      const imageUrl = row.getValue("image_url") as string;
      return imageUrl ? <img src={imageUrl} alt={row.original.name_en} className="h-16 w-16 object-cover rounded-md" /> : <div className="h-16 w-16 bg-secondary rounded-md" />;
    },
  },
  {
    accessorKey: "name_id",
    header: "Nama (ID)",
  },
  {
    accessorKey: "name_en",
    header: "Name (EN)",
  },
  {
    accessorKey: "family",
    header: "Famili",
  },
  {
    accessorKey: "origin",
    header: "Asal",
  },
  {
    id: "actions",
    cell: ({ row }) => <ActionsCell plant={row.original} />,
  },
];