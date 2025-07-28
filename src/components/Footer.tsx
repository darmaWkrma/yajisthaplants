import { useI18n } from "@/contexts/i18n";
import { MadeWithDyad } from "./made-with-dyad";
import { Leaf, Instagram, Facebook, Youtube } from "lucide-react"; // Youtube sebagai pengganti TikTok
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { CompanyProfile } from "@/types/database";
import { Skeleton } from "./ui/skeleton";

const fetchCompanyProfile = async (): Promise<CompanyProfile> => {
  const { data, error } = await supabase.from("company_profile").select("key, value_en, value_id");
  if (error) throw new Error(error.message);
  return data.reduce((acc, item) => {
    acc[item.key] = item;
    return acc;
  }, {} as CompanyProfile);
};

const Footer = () => {
  const { t, language } = useI18n();
  const { data: profile, isLoading } = useQuery({
    queryKey: ["company_profile_footer"], // Kunci query yang berbeda untuk menghindari konflik
    queryFn: fetchCompanyProfile,
  });

  const getProfileValue = (key: string) => {
    if (!profile || !profile[key]) return '';
    // Media sosial hanya menggunakan value_en karena URL tidak perlu diterjemahkan
    return profile[key].value_en;
  }

  const socialLinks = [
    { key: 'social_instagram', icon: Instagram, label: 'Instagram' },
    { key: 'social_facebook', icon: Facebook, label: 'Facebook' },
    { key: 'social_tiktok', icon: Youtube, label: 'TikTok' }, // Menggunakan ikon Youtube karena ikon TikTok tidak tersedia
  ];

  return (
    <footer className="bg-secondary">
      <div className="container py-8 text-secondary-foreground">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
              <Leaf className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg">Yajistha Plant</span>
            </div>
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} Yajistha Plant. {t({ en: "All rights reserved.", id: "Hak cipta dilindungi." })}
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-end">
            <div className="flex items-center space-x-4 mb-4">
              {isLoading ? (
                <>
                  <Skeleton className="h-6 w-6 rounded-full" />
                  <Skeleton className="h-6 w-6 rounded-full" />
                  <Skeleton className="h-6 w-6 rounded-full" />
                </>
              ) : (
                socialLinks.map((social) => {
                  const url = getProfileValue(social.key);
                  if (url && url !== `https://${social.label.toLowerCase()}.com`) { // Jangan tampilkan jika masih URL default
                    return (
                      <a
                        key={social.key}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        <social.icon className="h-5 w-5" />
                      </a>
                    );
                  }
                  return null;
                })
              )}
            </div>
            <div className="text-sm">
              <MadeWithDyad />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;