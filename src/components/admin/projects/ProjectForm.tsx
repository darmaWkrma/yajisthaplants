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
import { Project } from "@/types/database";
import { showSuccess, showError } from "@/utils/toast";
import { useI18n } from "@/contexts/i18n";
import { useState } from "react";

const formSchema = z.object({
  title_en: z.string().min(1, "English title is required"),
  title_id: z.string().min(1, "Indonesian title is required"),
  description_en: z.string().optional(),
  description_id: z.string().optional(),
  client_name: z.string().optional(),
  image_url: z.string().url("Must be a valid URL").optional().or(z.literal('')),
  testimonial_en: z.string().optional(),
  testimonial_id: z.string().optional(),
});

interface ProjectFormProps {
  project?: Project;
  onSuccess: () => void;
}

const ProjectForm = ({ project, onSuccess }: ProjectFormProps) => {
  const { t } = useI18n();
  const queryClient = useQueryClient();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(project?.image_url || null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title_en: project?.title_en || "",
      title_id: project?.title_id || "",
      description_en: project?.description_en || "",
      description_id: project?.description_id || "",
      client_name: project?.client_name || "",
      image_url: project?.image_url || "",
      testimonial_en: project?.testimonial_en || "",
      testimonial_id: project?.testimonial_id || "",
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
          .from('projects')
          .upload(filePath, imageFile, { upsert: false });

        if (uploadError) throw uploadError;

        const { data: urlData } = supabase.storage.from('projects').getPublicUrl(filePath);
        finalValues.image_url = urlData.publicUrl;
      }

      const { data, error } = project
        ? await supabase.from("projects").update(finalValues).eq("id", project.id).select().single()
        : await supabase.from("projects").insert(finalValues).select().single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      showSuccess(t({ en: `Project successfully ${project ? 'updated' : 'created'}!`, id: `Proyek berhasil ${project ? 'diperbarui' : 'dibuat'}!` }));
      queryClient.invalidateQueries({ queryKey: ["projects"] });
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
        <FormField
          control={form.control}
          name="title_id"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t({ en: "Title (Indonesian)", id: "Judul (Indonesia)" })}</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Taman Modern Minimalis" {...field} />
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
                <Input placeholder="e.g., Modern Minimalist Garden" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="client_name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t({ en: "Client Name", id: "Nama Klien" })}</FormLabel>
              <FormControl>
                <Input placeholder="e.g., John Doe" {...field} />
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
                <Textarea placeholder="Deskripsi singkat proyek..." {...field} />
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
                <Textarea placeholder="Short description of the project..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="testimonial_id"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t({ en: "Testimonial (Indonesian)", id: "Testimoni (Indonesia)" })}</FormLabel>
              <FormControl>
                <Textarea placeholder="Testimoni dari klien..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="testimonial_en"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t({ en: "Testimonial (English)", id: "Testimoni (Inggris)" })}</FormLabel>
              <FormControl>
                <Textarea placeholder="Testimonial from the client..." {...field} />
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

export default ProjectForm;