import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Skeleton } from "@/components/ui/skeleton";
import { showSuccess, showError } from "@/utils/toast";
import { useI18n } from "@/contexts/i18n";
import { CompanyProfile } from "@/types/database";
import HeroSlidesManager from "@/components/admin/settings/HeroSlidesManager";
import TrustedClientsManager from "@/components/admin/settings/TrustedClientsManager";
import AboutUsForm from "@/components/admin/settings/AboutUsForm";
import MissionVisionForm from "@/components/admin/settings/MissionVisionForm";
import ContactInfoForm from "@/components/admin/settings/ContactInfoForm";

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
          <AboutUsForm 
            control={form.control}
            handleFileChange={handleFileChange}
            imagePreview={imagePreview}
          />
          <MissionVisionForm control={form.control} />
          <ContactInfoForm control={form.control} />

          <Button type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? t({ en: "Saving...", id: "Menyimpan..." }) : t({ en: "Save Changes", id: "Simpan Perubahan" })}
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default AdminSettingsPage;