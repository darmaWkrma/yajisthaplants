import { useI18n } from "@/contexts/i18n";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@tanstack/react-query";
import { CompanyProfile } from "@/types/database";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const fetchAboutData = async (): Promise<CompanyProfile> => {
  const { data, error } = await supabase
    .from("company_profile")
    .select("key, value_en, value_id")
    .in('key', ['about_us_title', 'about_us_content', 'about_us_image']);

  if (error) throw error;

  return data.reduce((acc, item) => {
    acc[item.key] = item;
    return acc;
  }, {} as CompanyProfile);
};

const AboutSection = () => {
  const { language, t } = useI18n();
  const { data: profile, isLoading } = useQuery({
    queryKey: ["about_section_data"],
    queryFn: fetchAboutData,
  });

  const getProfileValue = (key: string, fallback: string = '') => {
    if (!profile || !profile[key]) return fallback;
    if (key === 'about_us_image') {
      return profile[key].value_en || fallback;
    }
    const value = language === 'id' ? profile[key].value_id : profile[key].value_en;
    return value || (language === 'id' ? profile[key].value_en : profile[key].value_id) || fallback;
  };

  const title = getProfileValue('about_us_title');
  const description = getProfileValue('about_us_content');
  const imageUrl = getProfileValue('about_us_image', "https://images.unsplash.com/photo-1587334274328-64186a80a93d?q=80&w=1974&auto=format&fit=crop");

  return (
    <section id="about" className="py-16 md:py-24 bg-white dark:bg-gray-950">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="w-full">
            {isLoading ? (
              <Skeleton className="w-full aspect-[4/3] rounded-lg" />
            ) : (
              <img
                src={imageUrl}
                alt={title || "About Us"}
                className="rounded-lg shadow-xl object-cover w-full aspect-[4/3]"
              />
            )}
          </div>
          <div className="prose lg:prose-lg dark:prose-invert max-w-none">
            {isLoading ? (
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
                <Button asChild className="mt-6 no-underline">
                  <Link to="/projects">
                    {t({ en: "View Our Work", id: "Lihat Karya Kami" })}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;