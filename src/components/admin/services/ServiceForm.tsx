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
import { Service } from "@/types/database";
import { showSuccess, showError } from "@/utils/toast";
import { useI18n } from "@/contexts/i18n";

const formSchema = z.object({
  title_en: z.string().min(1, "English title is required"),
  title_id: z.string().min(1, "Indonesian title is required"),
  description_en: z.string().optional(),
  description_id: z.string().optional(),
  price: z.coerce.number().positive("Price must be a positive number").optional(),
});

interface ServiceFormProps {
  service?: Service;
  onSuccess: () => void;
}

const ServiceForm = ({ service, onSuccess }: ServiceFormProps) => {
  const { t } = useI18n();
  const queryClient = useQueryClient();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title_en: service?.title_en || "",
      title_id: service?.title_id || "",
      description_en: service?.description_en || "",
      description_id: service?.description_id || "",
      price: service?.price || undefined,
    },
  });

  const mutation = useMutation({
    mutationFn: async (values: z.infer<typeof formSchema>) => {
      const { data, error } = service
        ? await supabase.from("services").update(values).eq("id", service.id).select().single()
        : await supabase.from("services").insert(values).select().single();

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