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
import { PlantCollection } from "@/types/database";
import { showSuccess, showError } from "@/utils/toast";
import { useI18n } from "@/contexts/i18n";
import { useState } from "react";

const formSchema = z.object({
  name_id: z.string().min(1, "Nama (ID) wajib diisi"),
  name_en: z.string().min(1, "Nama (EN) wajib diisi"),
  description_id: z.string().optional(),
  description_en: z.string().optional(),
  family: z.string().optional(),
  origin: z.string().optional(),
  image_url: z.string().url().optional().or(z.literal('')),
});

interface CollectionFormProps {
  plant?: PlantCollection;
  onSuccess: () => void;
}

const CollectionForm = ({ plant, onSuccess }: CollectionFormProps) => {
  const { t } = useI18n();
  const queryClient = useQueryClient();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(plant?.image_url || null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name_id: plant?.name_id || "",
      name_en: plant?.name_en || "",
      description_id: plant?.description_id || "",
      description_en: plant?.description_en || "",
      family: plant?.family || "",
      origin: plant?.origin || "",
      image_url: plant?.image_url || "",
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
      let finalValues = { ...values };

      if (imageFile) {
        const filePath = `public/${Date.now()}-${imageFile.name}`;
        const { error: uploadError } = await supabase.storage
          .from('plant_collections')
          .upload(filePath, imageFile, { upsert: false });

        if (uploadError) throw uploadError;

        const { data: urlData } = supabase.storage.from('plant_collections').getPublicUrl(filePath);
        finalValues.image_url = urlData.publicUrl;
      }

      const { data, error } = plant
        ? await supabase.from("plant_collections").update(finalValues).eq("id", plant.id).select().single()
        : await supabase.from("plant_collections").insert(finalValues).select().single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      showSuccess(t({ en: `Plant successfully ${plant ? 'updated' : 'added'}!`, id: `Tanaman berhasil ${plant ? 'diperbarui' : 'ditambahkan'}!` }));
      queryClient.invalidateQueries({ queryKey: ["plant_collections"] });
      onSuccess();
    },
    onError: (error) => {
      showError(t({ en: "An error occurred", id: "Terjadi kesalahan" }) + `: ${error.message}`);
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    mutation.mutate(values);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 max-h-[70vh] overflow-y-auto p-1">
        <FormField control={form.control} name="name_id" render={({ field }) => (<FormItem><FormLabel>Nama (ID)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="name_en" render={({ field }) => (<FormItem><FormLabel>Name (EN)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField
          control={form.control}
          name="image_url"
          render={() => (
            <FormItem>
              <FormLabel>{t({ en: "Image", id: "Gambar" })}</FormLabel>
              <FormControl>
                <Input type="file" accept="image/*" onChange={handleFileChange} />
              </FormControl>
              <FormDescription>{t({ en: "Choose a file to upload.", id: "Pilih file untuk diunggah." })}</FormDescription>
              {imagePreview && <img src={imagePreview} alt="Preview" className="w-full h-auto rounded-md max-h-48 object-contain border p-2 mt-2" />}
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField control={form.control} name="description_id" render={({ field }) => (<FormItem><FormLabel>Deskripsi (ID)</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="description_en" render={({ field }) => (<FormItem><FormLabel>Description (EN)</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="family" render={({ field }) => (<FormItem><FormLabel>Famili</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="origin" render={({ field }) => (<FormItem><FormLabel>Asal</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
        <Button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? t({ en: "Saving...", id: "Menyimpan..." }) : t({ en: "Save", id: "Simpan" })}
        </Button>
      </form>
    </Form>
  );
};

export default CollectionForm;