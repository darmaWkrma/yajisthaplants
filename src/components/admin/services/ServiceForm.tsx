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
import { Service } from "@/types/database";
import { showSuccess, showError } from "@/utils/toast";
import { useI18n } from "@/contexts/i18n";
import { useState } from "react";

const formSchema = z.object({
  title_en: z.string().min(1, "English title is required"),
  title_id: z.string().min(1, "Indonesian title is required"),
  description_en: z.string().optional(),
  description_id: z.string().optional(),
  price: z.coerce.number().positive("Price must be a positive number").optional(),
  image_url: z.string().url().optional().or(z.literal('')),
});

interface ServiceFormProps {
  service?: Service;
  onSuccess: () => void;
}

const ServiceForm = ({ service, onSuccess }: ServiceFormProps) => {
  const { t } = useI18n();
  const queryClient = useQueryClient();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(service?.image_url || null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title_en: service?.title_en || "",
      title_id: service?.title_id || "",
      description_en: service?.description_en || "",
      description_id: service?.description_id || "",
      price: service?.price || undefined,
      image_url: service?.image_url || "",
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
          .from('services')
          .upload(filePath, imageFile, { upsert: false });

        if (uploadError) throw uploadError;

        const { data: urlData } = supabase.storage.from('services').getPublicUrl(filePath);
        finalValues.image_url = urlData.publicUrl;
      }

      const { data, error } = service
        ? await supabase.from("services").update(finalValues).eq("id", service.id).select().single()
        : await supabase.from("services").insert(finalValues).select().single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      showSuccess(t({ en: `Service successfully ${service ? 'updated' : 'created'}!`, id: `Layanan berhasil ${service ? 'diperbarui' : 'dibuat'}!` }));
      queryClient.invalidateQueries({ queryKey: ["services"] });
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
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="title_id"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t({ en: "Title (Indonesian)", id: "Judul (Indonesia)" })}</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Perawatan Taman" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="title_en"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t({ en: "Title (English)", id: "Judul (Inggris)" })}</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Garden Maintenance" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="image_url"
          render={() => (
            <FormItem>
              <FormLabel>{t({ en: "Image", id: "Gambar" })}</FormLabel>
              <FormControl>
                <Input 
                  type="file" 
                  accept="image/*"
                  onChange={handleFileChange}
                />
              </FormControl>
              <FormDescription>
                {t({ en: "Choose a file to upload.", id: "Pilih file untuk diunggah." })}
              </FormDescription>
              {imagePreview && (
                <div className="mt-2">
                  <img src={imagePreview} alt="Preview" className="w-full h-auto rounded-md max-h-48 object-contain border p-2" />
                </div>
              )}
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description_id"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t({ en: "Description (Indonesian)", id: "Deskripsi (Indonesia)" })}</FormLabel>
              <FormControl>
                <Textarea placeholder="Deskripsi singkat layanan..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description_en"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t({ en: "Description (English)", id: "Deskripsi (Inggris)" })}</FormLabel>
              <FormControl>
                <Textarea placeholder="Short description of the service..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="price"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t({ en: "Price (IDR)", id: "Harga (IDR)" })}</FormLabel>
              <FormControl>
                <Input type="number" placeholder="e.g., 500000" {...field} />
              </FormControl>
              <FormMessage />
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

export default ServiceForm;