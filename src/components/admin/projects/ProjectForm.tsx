import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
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

  const mutation = useMutation({
    mutationFn: async (values: z.infer<typeof formSchema>) => {
      const { data, error } = project
        ? await supabase.from("projects").update(values).eq("id", project.id).select().single()
        : await supabase.from("projects").insert(values).select().single();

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
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t({ en: "Image URL", id: "URL Gambar" })}</FormLabel>
              <FormControl>
                <Input type="url" placeholder="https://example.com/image.jpg" {...field} />
              </FormControl>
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