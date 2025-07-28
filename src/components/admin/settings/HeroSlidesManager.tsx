import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { HeroSlide } from "@/types/database";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { PlusCircle, Edit, Trash, MoreVertical } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { showSuccess, showError } from "@/utils/toast";
import { useI18n } from "@/contexts/i18n";
import HeroSlideForm from "./HeroSlideForm";

const fetchHeroSlides = async (): Promise<HeroSlide[]> => {
  const { data, error } = await supabase.from("hero_slides").select("*").order("sort_order");
  if (error) throw new Error(error.message);
  return data || [];
};

const HeroSlidesManager = () => {
  const { t } = useI18n();
  const queryClient = useQueryClient();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedSlide, setSelectedSlide] = useState<HeroSlide | null>(null);

  const { data: slides, isLoading } = useQuery({
    queryKey: ["hero_slides"],
    queryFn: fetchHeroSlides,
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      const { error } = await supabase.from("hero_slides").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      showSuccess(t({ en: "Slide deleted successfully!", id: "Slide berhasil dihapus!" }));
      queryClient.invalidateQueries({ queryKey: ["hero_slides"] });
      setIsDeleteDialogOpen(false);
    },
    onError: (error) => {
      showError(t({ en: "An error occurred", id: "Terjadi kesalahan" }) + `: ${error.message}`);
    },
  });

  const handleEdit = (slide: HeroSlide) => {
    setSelectedSlide(slide);
    setIsEditDialogOpen(true);
  };

  const handleDelete = (slide: HeroSlide) => {
    setSelectedSlide(slide);
    setIsDeleteDialogOpen(true);
  };

  if (isLoading) {
    return <Skeleton className="h-64 w-full" />;
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>{t({ en: "Hero Section Slider", id: "Slider Bagian Hero" })}</CardTitle>
          <CardDescription>{t({ en: "Manage the slides on your homepage.", id: "Kelola slide di halaman beranda Anda." })}</CardDescription>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button><PlusCircle className="mr-2 h-4 w-4" />{t({ en: "Add Slide", id: "Tambah Slide" })}</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>{t({ en: "Add New Slide", id: "Tambah Slide Baru" })}</DialogTitle></DialogHeader>
            <HeroSlideForm onSuccess={() => setIsAddDialogOpen(false)} />
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {slides?.map((slide) => (
            <div key={slide.id} className="flex items-center justify-between rounded-lg border p-4">
              <div className="flex items-center gap-4">
                <img src={slide.image_url || 'https://via.placeholder.com/150'} alt={slide.title_en} className="h-16 w-24 object-cover rounded-md bg-secondary" />
                <div>
                  <p className="font-semibold">{slide.title_en}</p>
                  <p className="text-sm text-muted-foreground">{slide.subtitle_en}</p>
                </div>
              </div>
              <Dialog open={isEditDialogOpen && selectedSlide?.id === slide.id} onOpenChange={(open) => !open && setIsEditDialogOpen(false)}>
                <AlertDialog open={isDeleteDialogOpen && selectedSlide?.id === slide.id} onOpenChange={(open) => !open && setIsDeleteDialogOpen(false)}>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button></DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleEdit(slide)}><Edit className="mr-2 h-4 w-4" />{t({ en: "Edit", id: "Ubah" })}</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleDelete(slide)} className="text-red-600"><Trash className="mr-2 h-4 w-4" />{t({ en: "Delete", id: "Hapus" })}</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <DialogContent><DialogHeader><DialogTitle>{t({ en: "Edit Slide", id: "Ubah Slide" })}</DialogTitle></DialogHeader><HeroSlideForm slide={slide} onSuccess={() => setIsEditDialogOpen(false)} /></DialogContent>
                  <AlertDialogContent>
                    <AlertDialogHeader><AlertDialogTitle>{t({ en: "Are you sure?", id: "Apakah Anda yakin?" })}</AlertDialogTitle><AlertDialogDescription>{t({ en: "This will permanently delete the slide.", id: "Ini akan menghapus slide secara permanen." })}</AlertDialogDescription></AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>{t({ en: "Cancel", id: "Batal" })}</AlertDialogCancel>
                      <AlertDialogAction onClick={() => deleteMutation.mutate(slide.id)} disabled={deleteMutation.isPending} className="bg-destructive hover:bg-destructive/90">{deleteMutation.isPending ? t({ en: "Deleting...", id: "Menghapus..." }) : t({ en: "Delete", id: "Hapus" })}</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </Dialog>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default HeroSlidesManager;