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
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { showSuccess, showError } from "@/utils/toast";
import { useI18n } from "@/contexts/i18n";
import { CompanyProfile } from "@/types/database";
import HeroSlidesManager from "@/components/admin/settings/HeroSlidesManager";
import TrustedClientsManager from "@/components/admin/settings/TrustedClientsManager";

const formSchema = z.object({
  about_us_title_id: z.string().min(1, "Wajib diisi"),
  about_us_title_en: z.string().min(1, "Wajib diisi"),
  about_us_content_id: z.string().min(1, "Wajib diisi"),
  about_us_content_en: z.string().min(1, "Wajib diisi"),
  mission_title_id: z.string().min(1, "Wajib diisi"),
  mission_title_en: z.string().min(1, "Wajib diisi"),
  mission_content_id: z.string().min(1, "Wajib diisi"),
  mission_content_en: z.string().min(1, "Wajib diisi"),
  vision_title_id: z.string().min(1, "Wajib diisi"),
  vision_title_en: z.string().min(1, "Wajib diisi"),
  vision_content_id: z.string().min(1, "Wajib diisi"),
  vision_content_en: z.string().min(1, "Wajib diisi"),
  contact_email: z.string().email("Email tidak valid"),
  contact_phone: z.string().min(1, "Wajib diisi"),
  address: z.string().min(1, "Wajib diisi"),
  social_instagram: z.string().url().optional().or(z.literal('')),
  social_facebook: z.string().url().optional().or(z.literal('')),
  social_tiktok: z.string().url().optional().or(z.literal('')),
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
      about_us_title_id: '', about_us_title_en: '',
      about_us_content_id: '', about_us_content_en: '',
      mission_title_id: '', mission_title_en: '',
      mission_content_id: '', mission_content_en: '',
      vision_title_id: '', vision_title_en: '',
      vision_content_id: '', vision_content_en: '',
      contact_email: '', contact_phone: '',
      address: '', social_instagram: '',
      social_facebook: '', social_tiktok: '',
    },
  });

  useEffect(() => {
    if (profile) {
      form.reset({
        about_us_title_id: profile['about_us_title']?.value_id || '',
        about_us_title_en: profile['about_us_title']?.value_en || '',
        about_us_content_id: profile['about_us_content']?.value_id || '',
        about_us_content_en: profile['about_us_content']?.value_en || '',
        mission_title_id: profile['mission_title']?.value_id || '',
        mission_title_en: profile['mission_title']?.value_en || '',
        mission_content_id: profile['mission_content']?.value_id || '',
        mission_content_en: profile['mission_content']?.value_en || '',
        vision_title_id: profile['vision_title']?.value_id || '',
        vision_title_en: profile['vision_title']?.value_en || '',
        vision_content_id: profile['vision_content']?.value_id || '',
        vision_content_en: profile['vision_content']?.value_en || '',
        contact_email: profile['contact_email']?.value_en || '',
        contact_phone: profile['contact_phone']?.value_en || '',
        address: profile['address']?.value_en || '',
        social_instagram: profile['social_instagram']?.value_en || '',
        social_facebook: profile['social_facebook']?.value_en || '',
        social_tiktok: profile['social_tiktok']?.value_en || '',
      });
    }
  }, [profile, form.reset]);

  const mutation = useMutation({
    mutationFn: async (values: SettingsFormValues) => {
      const updates = [
        supabase.from('company_profile').upsert({ key: 'about_us_title', value_id: values.about_us_title_id, value_en: values.about_us_title_en }),
        supabase.from('company_profile').upsert({ key: 'about_us_content', value_id: values.about_us_content_id, value_en: values.about_us_content_en }),
        supabase.from('company_profile').upsert({ key: 'mission_title', value_id: values.mission_title_id, value_en: values.mission_title_en }),
        supabase.from('company_profile').upsert({ key: 'mission_content', value_id: values.mission_content_id, value_en: values.mission_content_en }),
        supabase.from('company_profile').upsert({ key: 'vision_title', value_id: values.vision_title_id, value_en: values.vision_title_en }),
        supabase.from('company_profile').upsert({ key: 'vision_content', value_id: values.vision_content_id, value_en: values.vision_content_en }),
        supabase.from('company_profile').upsert({ key: 'contact_email', value_id: values.contact_email, value_en: values.contact_email }),
        supabase.from('company_profile').upsert({ key: 'contact_phone', value_id: values.contact_phone, value_en: values.contact_phone }),
        supabase.from('company_profile').upsert({ key: 'address', value_id: values.address, value_en: values.address }),
        supabase.from('company_profile').upsert({ key: 'social_instagram', value_id: values.social_instagram, value_en: values.social_instagram }),
        supabase.from('company_profile').upsert({ key: 'social_facebook', value_id: values.social_facebook, value_en: values.social_facebook }),
        supabase.from('company_profile').upsert({ key: 'social_tiktok', value_id: values.social_tiktok, value_en: values.social_tiktok }),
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
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">{t({ en: "Site Settings", id: "Pengaturan Situs" })}</h1>
        <p className="text-muted-foreground">{t({ en: "Manage general content across your website.", id: "Kelola konten umum di seluruh situs web Anda." })}</p>
      </div>
      
      <HeroSlidesManager />
      <TrustedClientsManager />

      <Form {...form}>
        <form onSubmit={form.handleSubmit((d) => mutation.mutate(d))} className="space-y-8">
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
              <CardTitle>{t({ en: "Mission & Vision", id: "Misi & Visi" })}</CardTitle>
              <CardDescription>{t({ en: "Content for the mission and vision cards.", id: "Konten untuk kartu misi dan visi." })}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField control={form.control} name="mission_title_id" render={({ field }) => (<FormItem><FormLabel>Judul Misi (ID)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="mission_title_en" render={({ field }) => (<FormItem><FormLabel>Mission Title (EN)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="mission_content_id" render={({ field }) => (<FormItem><FormLabel>Konten Misi (ID)</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="mission_content_en" render={({ field }) => (<FormItem><FormLabel>Mission Content (EN)</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
              <hr className="my-4"/>
              <FormField control={form.control} name="vision_title_id" render={({ field }) => (<FormItem><FormLabel>Judul Visi (ID)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="vision_title_en" render={({ field }) => (<FormItem><FormLabel>Vision Title (EN)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="vision_content_id" render={({ field }) => (<FormItem><FormLabel>Konten Visi (ID)</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="vision_content_en" render={({ field }) => (<FormItem><FormLabel>Vision Content (EN)</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t({ en: "Contact Information", id: "Informasi Kontak" })}</CardTitle>
              <CardDescription>{t({ en: "Contact details and social media links.", id: "Detail kontak dan tautan media sosial." })}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField control={form.control} name="contact_email" render={({ field }) => (<FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="contact_phone" render={({ field }) => (<FormItem><FormLabel>Telepon</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="address" render={({ field }) => (<FormItem><FormLabel>Alamat</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormMessage>)} />
              <FormField control={form.control} name="social_instagram" render={({ field }) => (<FormItem><FormLabel>Instagram URL</FormLabel><FormControl><Input placeholder="https://instagram.com/username" {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="social_facebook" render={({ field }) => (<FormItem><FormLabel>Facebook URL</FormLabel><FormControl><Input placeholder="https://facebook.com/username" {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="social_tiktok" render={({ field }) => (<FormItem><FormLabel>TikTok URL</FormLabel><FormControl><Input placeholder="https://tiktok.com/@username" {...field} /></FormControl><FormMessage /></FormItem>)} />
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