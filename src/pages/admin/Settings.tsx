import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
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
  about_us_image: z.string().url().optional().or(z.literal('')),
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
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const { data: profile, isLoading } = useQuery({
    queryKey: ["company_profile"],
    queryFn: fetchCompanyProfile,
  });

  const form = useForm<SettingsFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      about_us_title_id: "Kisah di Balik Keunggulan Lanskap Kami",
      about_us_title_en: "The Story Behind Our Landscaping Excellence",
      about_us_content_id: "Didirikan dengan hasrat terhadap alam dan desain, perusahaan kami telah berkembang dari tim lokal kecil menjadi layanan lanskap terkemuka. Kami percaya setiap ruang luar memiliki potensi untuk menjadi tempat perlindungan yang indah dan menenangkan.",
      about_us_content_en: "Founded with a passion for nature and design, our company has grown from a small local team to a leading landscaping service. We believe every outdoor space has the potential to be a beautiful and calming sanctuary.",
      about_us_image: "",
      mission_title_id: "Misi Kami",
      mission_title_en: "Our Mission",
      mission_content_id: "Menciptakan lanskap yang indah dan berkelanjutan yang memperkaya kehidupan, menghubungkan orang dengan alam, dan meningkatkan nilai properti.",
      mission_content_en: "To create beautiful and sustainable landscapes that enrich lives, connect people with nature, and enhance property value.",
      vision_title_id: "Visi Kami",
      vision_title_en: "Our Vision",
      vision_content_id: "Menjadi mitra lanskap yang paling tepercaya dan inovatif di wilayah ini, terkenal dengan desain kreatif, pengerjaan berkualitas, dan layanan pelanggan yang luar biasa.",
      vision_content_en: "To be the most trusted and innovative landscaping partner in the region, renowned for our creative designs, quality craftsmanship, and exceptional customer service.",
      contact_email: "kontak@yajisthaplant.com",
      contact_phone: "+62 812 3456 7890",
      address: "Jl. Kebun Raya No. 123, Jakarta, Indonesia",
      social_instagram: "https://instagram.com/yajisthaplant",
      social_facebook: "https://facebook.com/yajisthaplant",
      social_tiktok: "https://tiktok.com/@yajisthaplant",
    },
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  useEffect(() => {
    if (profile && Object.keys(profile).length > 0) {
      const imageUrl = profile['about_us_image']?.value_en || '';
      form.reset({
        about_us_title_id: profile['about_us_title']?.value_id || '',
        about_us_title_en: profile['about_us_title']?.value_en || '',
        about_us_content_id: profile['about_us_content']?.value_id || '',
        about_us_content_en: profile['about_us_content']?.value_en || '',
        about_us_image: imageUrl,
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
      if (imageUrl) {
        setImagePreview(imageUrl);
      }
    }
  }, [profile, form]);

  const mutation = useMutation({
    mutationFn: async (values: SettingsFormValues) => {
      let finalValues = { ...values };

      if (imageFile) {
        const filePath = `public/about/${Date.now()}-${imageFile.name}`;
        const { error: uploadError } = await supabase.storage
          .from('services') // Menggunakan bucket yang ada untuk konsistensi
          .upload(filePath, imageFile, { upsert: true });

        if (uploadError) throw uploadError;

        const { data: urlData } = supabase.storage.from('services').getPublicUrl(filePath);
        finalValues.about_us_image = urlData.publicUrl;
      }

      const rowsToUpsert = [
        { key: 'about_us_title', value_id: finalValues.about_us_title_id, value_en: finalValues.about_us_title_en },
        { key: 'about_us_content', value_id: finalValues.about_us_content_id, value_en: finalValues.about_us_content_en },
        { key: 'about_us_image', value_id: finalValues.about_us_image, value_en: finalValues.about_us_image },
        { key: 'mission_title', value_id: finalValues.mission_title_id, value_en: finalValues.mission_title_en },
        { key: 'mission_content', value_id: finalValues.mission_content_id, value_en: finalValues.mission_content_en },
        { key: 'vision_title', value_id: finalValues.vision_title_id, value_en: finalValues.vision_title_en },
        { key: 'vision_content', value_id: finalValues.vision_content_id, value_en: finalValues.vision_content_en },
        { key: 'contact_email', value_id: finalValues.contact_email, value_en: finalValues.contact_email },
        { key: 'contact_phone', value_id: finalValues.contact_phone, value_en: finalValues.contact_phone },
        { key: 'address', value_id: finalValues.address, value_en: finalValues.address },
        { key: 'social_instagram', value_id: finalValues.social_instagram, value_en: finalValues.social_instagram },
        { key: 'social_facebook', value_id: finalValues.social_facebook, value_en: finalValues.social_facebook },
        { key: 'social_tiktok', value_id: finalValues.social_tiktok, value_en: finalValues.social_tiktok },
      ];

      const { error } = await supabase.from('company_profile').upsert(rowsToUpsert, {
        onConflict: 'key',
      });

      if (error) throw error;
    },
    onSuccess: () => {
      showSuccess(t({ en: "Settings updated successfully!", id: "Pengaturan berhasil diperbarui!" }));
      queryClient.invalidateQueries({ queryKey: ["company_profile"] });
      queryClient.invalidateQueries({ queryKey: ["about_section_data"] });
      setImageFile(null);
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
              <FormField
                control={form.control}
                name="about_us_title_id"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Judul (ID)</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="about_us_title_en"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title (EN)</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="about_us_content_id"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Konten (ID)</FormLabel>
                    <FormControl>
                      <Textarea rows={5} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="about_us_content_en"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Content (EN)</FormLabel>
                    <FormControl>
                      <Textarea rows={5} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="about_us_image"
                render={() => (
                  <FormItem>
                    <FormLabel>Gambar Tentang Kami</FormLabel>
                    <FormControl>
                      <Input 
                        type="file" 
                        accept="image/*"
                        onChange={handleFileChange}
                      />
                    </FormControl>
                    <FormDescription>
                      {t({ en: "Choose a file to upload. This will replace the existing image URL.", id: "Pilih file untuk diunggah. Ini akan menggantikan URL gambar yang ada." })}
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
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t({ en: "Mission & Vision", id: "Misi & Visi" })}</CardTitle>
              <CardDescription>{t({ en: "Content for the mission and vision cards.", id: "Konten untuk kartu misi dan visi." })}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="mission_title_id"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Judul Misi (ID)</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="mission_title_en"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mission Title (EN)</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="mission_content_id"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Konten Misi (ID)</FormLabel>
                    <FormControl>
                      <Textarea {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="mission_content_en"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mission Content (EN)</FormLabel>
                    <FormControl>
                      <Textarea {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <hr className="my-4"/>
              <FormField
                control={form.control}
                name="vision_title_id"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Judul Visi (ID)</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="vision_title_en"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Vision Title (EN)</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="vision_content_id"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Konten Visi (ID)</FormLabel>
                    <FormControl>
                      <Textarea {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="vision_content_en"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Vision Content (EN)</FormLabel>
                    <FormControl>
                      <Textarea {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t({ en: "Contact Information", id: "Informasi Kontak" })}</CardTitle>
              <CardDescription>{t({ en: "Contact details and social media links.", id: "Detail kontak dan tautan media sosial." })}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="contact_email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="contact_phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Telepon</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Alamat</FormLabel>
                    <FormControl>
                      <Textarea {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="social_instagram"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Instagram URL</FormLabel>
                    <FormControl>
                      <Input placeholder="https://instagram.com/username" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="social_facebook"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Facebook URL</FormLabel>
                    <FormControl>
                      <Input placeholder="https://facebook.com/username" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="social_tiktok"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>TikTok URL</FormLabel>
                    <FormControl>
                      <Input placeholder="https://tiktok.com/@username" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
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