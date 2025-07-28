import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { HeroSlide } from "@/types/database";
import { showSuccess, showError } from "@/utils/toast";
import { useI18n } from "@/contexts/i18n";
import { useState } from "react";
import { Switch } from "@/components/ui/switch";

const formSchema = z.object({
  title_id: z.string().min(1, "Wajib diisi"),
  title_en: z.string().min(1, "Wajib diisi"),
  subtitle_id: z.string().optional(),
  subtitle_en: z.string().optional(),
  image_url: z.string().url("URL tidak valid").optional().or(z.literal('')),
  is_active: z.boolean().default(true),
});

interface HeroSlideFormProps {
  slide?: HeroSlide;
  onSuccess: () => void;
}

const HeroSlideForm = ({ slide, onSuccess }: HeroSlideFormProps) => {
  const { t } = useI18n();
  const queryClient = useQueryClient();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(slide?.image_url || null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title_id: slide?.title_id || "",
      title_en: slide?.title_en || "",
      subtitle_id: slide?.subtitle_id || "",
      subtitle_en: slide?.subtitle_en || "",
      image_url: slide?.image_url || "",
      is_active: slide?.is_active ?? true,
    },
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const mutation = useMutation({
    mutationFn: async (values: z.infer<typeof formSchema>) => {
      let finalImageUrl = values.image_url;

      if (imageFile) {
        const filePath = `public/hero/${Date.now()}-${imageFile.name}`;
        const { error: uploadError } = await supabase.storage
          .from('services') // Menggunakan bucket yang sama untuk konsistensi
          .upload(filePath, imageFile, { upsert: true });

        if (uploadError) throw uploadError;

        const { data: urlData } = supabase.storage.from('services').getPublicUrl(filePath);
        finalImageUrl = urlData.publicUrl;
      }

      const payload = { ...values, image_url: finalImageUrl };

      const { data, error } = slide
        ? await supabase.from("hero_slides").update(payload).eq("id", slide.id).select().single()
        : await supabase.from("hero_slides").insert(payload).select().single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      showSuccess(t({ en: `Slide successfully ${slide ? 'updated' : 'created'}!`, id: `Slide berhasil ${slide ? 'diperbarui' : 'dibuat'}!` }));
      queryClient.invalidateQueries({ queryKey: ["hero_slides"] });
      onSuccess();
    },
    onError: (error) => {
      showError(t({ en: "An error occurred", id: "Terjadi kesalahan" }) + `: ${error.message}`);
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit((d) => mutation.mutate(d))} className="space-y-4 max-h-[70vh] overflow-y-auto p-1">
        <FormField control={form.control} name="title_id" render={({ field }) => (<FormItem><FormLabel>Judul (ID)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="title_en" render={({ field }) => (<FormItem><FormLabel>Title (EN)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="subtitle_id" render={({ field }) => (<FormItem><FormLabel>Subjudul (ID)</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="subtitle_en" render={({ field }) => (<FormItem><FormLabel>Subtitle (EN)</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField
          control={form.control}
          name="image_url"
          render={() => (
            <FormItem>
              <FormLabel>{t({ en: "Background Image", id: "Gambar Latar" })}</FormLabel>
              <FormControl>
                <Input type="file" accept="image/*" onChange={handleFileChange} />
              </FormControl>
              <FormDescription>{t({ en: "Choose a file to upload.", id: "Pilih file untuk diunggah." })}</FormDescription>
              {imagePreview && <img src={imagePreview} alt="Preview" className="w-full h-auto rounded-md max-h-48 object-contain border p-2 mt-2" />}
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="is_active"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
              <div className="space-y-0.5">
                <FormLabel>{t({ en: "Active", id: "Aktif" })}</FormLabel>
                <FormDescription>{t({ en: "Show this slide on the homepage.", id: "Tampilkan slide ini di beranda." })}</FormDescription>
              </div>
              <FormControl>
                <Switch checked={field.value} onCheckedChange={field.onChange} />
              </FormControl>
            </FormItem>
          )}
        />
        <Button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? t({ en: "Saving...", id: "Menyimpan..." }) : t({ en: "Save", id: "Simpan" })}
        </Button>
      </form>
    </Form>
  );
};

export default HeroSlideForm;