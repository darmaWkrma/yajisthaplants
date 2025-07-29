"use client";

import { useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { ContactSubmission } from "@/types/database";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
  DialogDescription,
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
} from "@/components/ui/alert-dialog";
import { MoreHorizontal, Trash, Eye, CheckCircle, XCircle } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { showSuccess, showError } from "@/utils/toast";
import { useI18n } from "@/contexts/i18n";
import { format } from "date-fns";

const ActionsCell = ({ submission }: { submission: ContactSubmission }) => {
  const { t } = useI18n();
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const queryClient = useQueryClient();

  const updateMutation = useMutation({
    mutationFn: async (is_read: boolean) => {
      const { error } = await supabase.from("contact_submissions").update({ is_read }).eq("id", submission.id);
      if (error) throw error;
    },
    onSuccess: () => {
      showSuccess(t({ en: "Status updated!", id: "Status diperbarui!" }));
      queryClient.invalidateQueries({ queryKey: ["contact_submissions"] });
      queryClient.invalidateQueries({ queryKey: ["unreadMessagesCount"] });
    },
    onError: (error) => {
      showError(t({ en: "An error occurred", id: "Terjadi kesalahan" }) + `: ${error.message}`);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      const { error } = await supabase.from("contact_submissions").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      showSuccess(t({ en: "Message deleted!", id: "Pesan dihapus!" }));
      queryClient.invalidateQueries({ queryKey: ["contact_submissions"] });
      queryClient.invalidateQueries({ queryKey: ["unreadMessagesCount"] });
      setIsDeleteDialogOpen(false);
    },
    onError: (error) => {
      showError(t({ en: "An error occurred", id: "Terjadi kesalahan" }) + `: ${error.message}`);
    },
  });

  return (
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
          <DropdownMenuItem onClick={() => updateMutation.mutate(!submission.is_read)}>
            {submission.is_read ? <XCircle className="mr-2 h-4 w-4" /> : <CheckCircle className="mr-2 h-4 w-4" />}
            {submission.is_read ? t({ en: "Mark as Unread", id: "Tandai Belum Dibaca" }) : t({ en: "Mark as Read", id: "Tandai Sudah Dibaca" })}
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setIsDeleteDialogOpen(true)} className="text-red-600">
            <Trash className="mr-2 h-4 w-4" />
            {t({ en: "Delete", id: "Hapus" })}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{t({ en: "Are you sure?", id: "Apakah Anda yakin?" })}</AlertDialogTitle>
          <AlertDialogDescription>
            {t({ en: "This will permanently delete the message.", id: "Ini akan menghapus pesan secara permanen." })}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{t({ en: "Cancel", id: "Batal" })}</AlertDialogCancel>
          <AlertDialogAction
            onClick={() => deleteMutation.mutate(submission.id)}
            disabled={deleteMutation.isPending}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            {deleteMutation.isPending ? t({ en: "Deleting...", id: "Menghapus..." }) : t({ en: "Delete", id: "Hapus" })}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export const columns: ColumnDef<ContactSubmission>[] = [
  {
    accessorKey: "is_read",
    header: "Status",
    cell: ({ row }) => {
      const isRead = row.getValue("is_read");
      const { t } = useI18n();
      return isRead ? (
        <Badge variant="secondary">{t({ en: "Read", id: "Dibaca" })}</Badge>
      ) : (
        <Badge variant="default" className="bg-primary">{t({ en: "Unread", id: "Baru" })}</Badge>
      );
    },
  },
  {
    accessorKey: "name",
    header: "Nama",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "message",
    header: "Pesan",
    cell: ({ row }) => {
      const { t } = useI18n();
      const message = row.getValue("message") as string;
      const submission = row.original;

      return (
        <Dialog>
          <DialogTrigger asChild>
            <div className="flex items-center cursor-pointer">
              <p className="truncate max-w-xs">{message}</p>
              <Button variant="ghost" size="sm" className="ml-2">
                <Eye className="h-4 w-4 mr-1" /> {t({ en: "View", id: "Lihat" })}
              </Button>
            </div>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t({ en: "Message from", id: "Pesan dari" })} {submission.name}</DialogTitle>
              <DialogDescription>{submission.email}</DialogDescription>
            </DialogHeader>
            <div className="py-4 whitespace-pre-wrap">{message}</div>
          </DialogContent>
        </Dialog>
      );
    },
  },
  {
    accessorKey: "created_at",
    header: "Diterima",
    cell: ({ row }) => {
      const date = new Date(row.getValue("created_at"));
      return format(date, "dd MMM yyyy, HH:mm");
    },
  },
  {
    id: "actions",
    cell: ({ row }) => <ActionsCell submission={row.original} />,
  },
];