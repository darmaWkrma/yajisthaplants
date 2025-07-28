import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { showSuccess, showError } from "@/utils/toast";
import { useI18n } from "@/contexts/i18n";
import { CompanyProfile } from "@/types/database";

const formSchema = z.object({
  hero_title_id: z.string().min(1, "Wajib diisi"),
  hero_title_en: z.string().min(1, "Wajib diisi"),
  hero_subtitle_id: z.string().min(1, "Wajib diisi"),
  hero_subtitle_en: z.string().min(1, "Wajib diisi"),
  about_us_title_id: z.string().min(1, "Wajib diisi"),
  about_us_title_en: z.string().min(1, "Wajib diisi"),
  about_us_content_id: z.string().min(1, "Wajib diisi"),
  about_us_content_en: z.string().min(1, "Wajib diisi"),
  contact_email: z.string().email("Email tidak valid"),
  contact_phone: z.string().min(1, "Wajib diisi"),
  address: z.string().min(1, "Wajib diisi"),
});

type SettingsFormValues = z.infer<typeof formSchema>;

const fetchCompanyProfile = async (): Promise<CompanyProfile> => {
  const { data, error } = await supabase.from("company_profile").select("key, value_en, value_id");
  if (error) throw new Error(error.message);
  return data.reduce((acc, item) => {
    acc[item.key] = item;
    return acc;
  }, {} as CompanyProfile);
};

const AdminSettingsPage = () => {
  const { t } = useI18n();
  const queryClient = useQueryClient();

  const { data: profile, isLoading } = useQuery({
    queryKey: ["company_profile"],
    queryFn: fetchCompanyProfile,
  });

  const form = useForm<SettingsFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      hero_title_id: '',
      hero_title_en: '',
      hero_subtitle_id: '',
      hero_subtitle_en: '',
      about_us_title_id: '',
      about_us_title_en: '',
      about_us_content_id: '',
      about_us_content_en: '',
      contact_email: '',
      contact_phone: '',
      address: '',
    },
  });

  useEffect(() => {
    if (profile) {
      form.reset({
        hero_title_id: profile['hero_title']?.value_id || '',
        hero_title_en: profile['hero_title']?.value_en || '',
        hero_subtitle_id: profile['hero_subtitle']?.value_id || '',
        hero_subtitle_en: profile['hero_subtitle']?.value_en || '',
        about_us_title_id: profile['about_us_title']?.value_id || '',
        about_us_title_en: profile['about_us_title']?.value_en || '',
        about_us_content_id: profile['about_us_content']?.value_id || '',
        about_us_content_en: profile['about_us_content']?.value_en || '',
        contact_email: profile['contact_email']?.value_en || '',
        contact_phone: profile['contact_phone']?.value_en || '',
        address: profile['address']?.value_en || '',
      });
    }
  }, [profile, form.reset]);

  const mutation = useMutation({
    mutationFn: async (values: SettingsFormValues) => {
      const updates = [
        supabase.from('company_profile').update({ value_id: values.hero_title_id, value_en: values.hero_title_en }).eq('key', 'hero_title'),
        supabase.from('company_profile').update({ value_id: values.hero_subtitle_id, value_en: values.hero_subtitle_en }).eq('key', 'hero_subtitle'),
        supabase.from('company_profile').update({ value_id: values.about_us_title_id, value_en: values.about_us_title_en }).eq('key', 'about_us_title'),
        supabase.from('company_profile').update({ value_id: values.about_us_content_id, value_en: values.about_us_content_en }).eq('key', 'about_us_content'),
        supabase.from('company_profile').update({ value_id: values.contact_email, value_en: values.contact_email }).eq('key', 'contact_email'),
        supabase.from('company_profile').update({ value_id: values.contact_phone, value_en: values.contact_phone }).eq('key', 'contact_phone'),
        supabase.from('company_profile').update({ value_id: values.address, value_en: values.address }).eq('key', 'address'),
      ];
      
      const results = await Promise.all(updates);
      const firstError = results.find(res => res.error)?.error;
      if (firstError) throw firstError;
    },
    onSuccess: () => {
      showSuccess(t({ en: "Settings updated successfully!", id: "Pengaturan berhasil diperbarui!" }));
      queryClient.invalidateQueries({ queryKey: ["company_profile"] });
    },
    onError: (error) => {
      showError(t({ en: "An error occurred", id: "Terjadi kesalahan" }) + `: ${error.message}`);
    },
  });

  if (isLoading) {
    return (
      <div>
        <h1 className="text-3xl font-bold mb-6">{t({ en: "Site Settings", id: "Pengaturan Situs" })}</h1>
        <div className="space-y-6">
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-10 w-32" />
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">{t({ en: "Site Settings", id: "Pengaturan Situs" })}</h1>
      <p className="text-muted-foreground mb-6">{t({ en: "Manage general content across your website.", id: "Kelola konten umum di seluruh situs web Anda." })}</p>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit((d) => mutation.mutate(d))} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>{t({ en: "Hero Section", id: "Bagian Hero" })}</CardTitle>
              <CardDescription>{t({ en: "Content for the main section of the homepage.", id: "Konten untuk bagian utama halaman beranda." })}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField control={form.control} name="hero_title_id" render={({ field }) => (<FormItem><FormLabel>Judul (ID)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="hero_title_en" render={({ field }) => (<FormItem><FormLabel>Title (EN)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="hero_subtitle_id" render={({ field }) => (<FormItem><FormLabel>Subjudul (ID)</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="hero_subtitle_en" render={({ field }) => (<FormItem><FormLabel>Subtitle (EN)</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t({ en: "About Us Section", id: "Bagian Tentang Kami" })}</CardTitle>
              <CardDescription>{t({ en: "Content for the about us section on the homepage.", id: "Konten untuk bagian tentang kami di halaman beranda." })}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField control={form.control} name="about_us_title_id" render={({ field }) => (<FormItem><FormLabel>Judul (ID)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="about_us_title_en" render={({ field }) => (<FormItem><FormLabel>Title (EN)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="about_us_content_id" render={({ field }) => (<FormItem><FormLabel>Konten (ID)</FormLabel><FormControl><Textarea rows={5} {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="about_us_content_en" render={({ field }) => (<FormItem><FormLabel>Content (EN)</FormLabel><FormControl><Textarea rows={5} {...field} /></FormControl><FormMessage /></FormItem>)} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t({ en: "Contact Information", id: "Informasi Kontak" })}</CardTitle>
              <CardDescription>{t({ en: "Contact details displayed on the contact page.", id: "Detail kontak yang ditampilkan di halaman kontak." })}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField control={form.control} name="contact_email" render={({ field }) => (<FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="contact_phone" render={({ field }) => (<FormItem><FormLabel>Telepon</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="address" render={({ field }) => (<FormItem><FormLabel>Alamat</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
            </CardContent>
          </Card>

          <Button type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? t({ en: "Saving...", id: "Menyimpan..." }) : t({ en: "Save Changes", id: "Simpan Perubahan" })}
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default AdminSettingsPage;