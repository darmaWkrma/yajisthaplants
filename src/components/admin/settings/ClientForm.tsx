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
import { TrustedClient } from "@/types/database";
import { showSuccess, showError } from "@/utils/toast";
import { useI18n } from "@/contexts/i18n";
import { useState } from "react";

const formSchema = z.object({
  name: z.string().min(1, "Nama klien wajib diisi"),
  image_url: z.string().url().optional().or(z.literal('')),
});

interface ClientFormProps {
  client?: TrustedClient;
  onSuccess: () => void;
}

const ClientForm = ({ client, onSuccess }: ClientFormProps) => {
  const { t } = useI18n();
  const queryClient = useQueryClient();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(client?.image_url || null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: client?.name || "",
      image_url: client?.image_url || "",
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
        const filePath = `public/clients/${Date.now()}-${imageFile.name}`;
        const { error: uploadError } = await supabase.storage
          .from('services') // Reusing existing bucket for simplicity
          .upload(filePath, imageFile, { upsert: true });

        if (uploadError) throw uploadError;

        const { data: urlData } = supabase.storage.from('services').getPublicUrl(filePath);
        finalValues.image_url = urlData.publicUrl;
      }

      const { data, error } = client
        ? await supabase.from("trusted_clients").update(finalValues).eq("id", client.id).select().single()
        : await supabase.from("trusted_clients").insert(finalValues).select().single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      showSuccess(t({ en: `Client successfully ${client ? 'updated' : 'added'}!`, id: `Klien berhasil ${client ? 'diperbarui' : 'ditambahkan'}!` }));
      queryClient.invalidateQueries({ queryKey: ["trusted_clients"] });
      queryClient.invalidateQueries({ queryKey: ["trusted_clients_public"] });
      onSuccess();
    },
    onError: (error) => {
      showError(t({ en: "An error occurred", id: "Terjadi kesalahan" }) + `: ${error.message}`);
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit((d) => mutation.mutate(d))} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t({ en: "Client Name", id: "Nama Klien" })}</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Forbes, TechCrunch" {...field} />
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
              <FormLabel>{t({ en: "Client Logo", id: "Logo Klien" })}</FormLabel>
              <FormControl>
                <Input type="file" accept="image/*" onChange={handleFileChange} />
              </FormControl>
              <FormDescription>{t({ en: "Upload a logo (PNG, JPG, SVG).", id: "Unggah logo (PNG, JPG, SVG)." })}</FormDescription>
              {imagePreview && <img src={imagePreview} alt="Logo Preview" className="w-32 h-auto rounded-md border p-2 mt-2 bg-gray-100 object-contain" />}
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

export default ClientForm;