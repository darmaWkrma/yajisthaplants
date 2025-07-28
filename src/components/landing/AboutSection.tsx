import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/contexts/i18n";
import { CompanyProfile } from "@/types/database";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, Target } from "lucide-react";
import { Skeleton } from "../ui/skeleton";

const fetchCompanyProfile = async (): Promise<CompanyProfile> => {
  const { data, error } = await supabase.from("company_profile").select("key, value_en, value_id");
  if (error) throw new Error(error.message);
  return data.reduce((acc, item) => {
    acc[item.key] = item;
    return acc;
  }, {} as CompanyProfile);
};

const AboutSection = () => {
  const { language } = useI18n();
  const { data: profile, isLoading } = useQuery({
    queryKey: ["company_profile"],
    queryFn: fetchCompanyProfile,
  });

  const getProfileValue = (key: string, lang: 'id' | 'en') => profile?.[key]?.[lang === 'id' ? 'value_id' : 'value_en'];

  const title = getProfileValue('about_us_title', language);
  const content = getProfileValue('about_us_content', language);
  const missionTitle = getProfileValue('mission_title', language);
  const missionContent = getProfileValue('mission_content', language);
  const visionTitle = getProfileValue('vision_title', language);
  const visionContent = getProfileValue('vision_content', language);

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="w-full h-full">
          <img
            src="https://images.unsplash.com/photo-1587334274328-64186a80a93d?q=80&w=1974&auto=format&fit=crop"
            alt="Gardener"
            className="rounded-lg shadow-xl object-cover w-full h-full"
          />
        </div>
        <div>
          {isLoading ? (
            <div className="space-y-4">
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-6 w-full" />
              <Skeleton className="h-6 w-full" />
              <Skeleton className="h-6 w-5/6" />
            </div>
          ) : (
            <>
              <h2 className="text-3xl md:text-4xl font-bold text-brand-dark-green">
                {title || "The Story Behind Our Landscaping Excellence"}
              </h2>
              <p className="mt-4 text-gray-600">
                {content || "Founded with a passion for nature and design, our company has grown from a small local team to a leading landscaping service. We believe every outdoor space has the potential to be a sanctuary."}
              </p>
            </>
          )}
          <div className="mt-8 grid sm:grid-cols-2 gap-6">
            {isLoading ? (
              <>
                <Skeleton className="h-48 w-full" />
                <Skeleton className="h-48 w-full" />
              </>
            ) : (
              <>
                <Card>
                  <CardHeader className="flex-row items-center gap-4">
                    <Target className="w-8 h-8 text-primary" />
                    <CardTitle>{missionTitle || "Our Mission"}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {missionContent || "To create beautiful and sustainable landscapes that enrich lives and connect people with nature."}
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex-row items-center gap-4">
                    <Eye className="w-8 h-8 text-primary" />
                    <CardTitle>{visionTitle || "Our Vision"}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {visionContent || "To be the most trusted and innovative landscaping partner, renowned for our design and quality."}
                  </CardContent>
                </Card>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;