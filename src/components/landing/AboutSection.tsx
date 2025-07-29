import { useEffect, useState } from "react";
import { useTranslation } from "@/context/TranslationContext";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";

interface CompanyProfile {
  about_us_title?: string;
  about_us_description?: string;
  about_us_image?: string;
}

const AboutSection = () => {
  const { language } = useTranslation();
  const [profile, setProfile] = useState<CompanyProfile>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCompanyProfile = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("company_profile")
        .select("key, value_en, value_id")
        .in('key', ['about_us_title', 'about_us_description', 'about_us_image']);

      if (error) {
        console.error("Error fetching company profile:", error);
      } else {
        const profileData = data.reduce((acc, item) => {
          // For image, use value_en as it's not language-specific
          if (item.key === 'about_us_image') {
            acc[item.key] = item.value_en || item.value_id;
          } else {
            acc[item.key] = language === 'id' ? item.value_id : item.value_en;
          }
          return acc;
        }, {} as { [key: string]: string });
        setProfile(profileData);
      }
      setLoading(false);
    };

    fetchCompanyProfile();
  }, [language]);

  const title = profile.about_us_title;
  const description = profile.about_us_description;
  const imageUrl = profile.about_us_image || "https://images.unsplash.com/photo-1587334274328-64186a80a93d?q=80&w=1974&auto=format&fit=crop";

  return (
    <section id="about" className="py-16 md:py-24 bg-gray-50 dark:bg-gray-950">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="w-full md:h-[450px] h-[300px]">
            {loading ? (
              <Skeleton className="w-full h-full rounded-lg" />
            ) : (
              <img
                src={imageUrl}
                alt={title || "About Us"}
                className="rounded-lg shadow-xl object-cover w-full h-full"
              />
            )}
          </div>
          <div className="prose lg:prose-lg dark:prose-invert max-w-none">
            {loading ? (
              <>
                <Skeleton className="h-10 w-3/4 mb-4" />
                <Skeleton className="h-6 w-full mb-2" />
                <Skeleton className="h-6 w-full mb-2" />
                <Skeleton className="h-6 w-5/6" />
              </>
            ) : (
              <>
                <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
                  {title}
                </h2>
                <p>{description}</p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;