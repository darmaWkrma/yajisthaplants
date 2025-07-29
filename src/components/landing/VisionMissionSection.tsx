import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/contexts/i18n";
import { CompanyProfile } from "@/types/database";
import { Skeleton } from "@/components/ui/skeleton";
import { Eye, Target } from "lucide-react";

// Fetch only the required data for vision and mission
const fetchVisionMissionData = async (): Promise<CompanyProfile> => {
  const { data, error } = await supabase
    .from("company_profile")
    .select("key, value_en, value_id")
    .in('key', ['mission_title_en', 'mission_title_id', 'mission_content_en', 'mission_content_id', 'vision_title_en', 'vision_title_id', 'vision_content_en', 'vision_content_id']);

  if (error) throw error;

  return data.reduce((acc, item) => {
    acc[item.key] = item;
    return acc;
  }, {} as CompanyProfile);
};

const VisionMissionSection = () => {
  const { t, language } = useI18n();
  const { data: profile, isLoading } = useQuery({
    queryKey: ["vision_mission_data"],
    queryFn: fetchVisionMissionData,
  });

  const getProfileValue = (key: string, fallback: string = '') => {
    if (!profile || !profile[key]) return fallback;
    const value = language === 'id' ? profile[key].value_id : profile[key].value_en;
    return value || (language === 'id' ? profile[key].value_en : profile[key].value_id) || fallback;
  };

  const visionTitle = getProfileValue('vision_title_en', t({ en: 'Our Vision', id: 'Visi Kami' }));
  const visionContent = getProfileValue('vision_content_en');
  const missionTitle = getProfileValue('mission_title_en', t({ en: 'Our Mission', id: 'Misi Kami' }));
  const missionContent = getProfileValue('mission_content_en');

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8">
          {isLoading ? (
            <>
              <div className="p-6 border rounded-lg border-border"><Skeleton className="h-32 w-full" /></div>
              <div className="p-6 border rounded-lg border-border"><Skeleton className="h-32 w-full" /></div>
            </>
          ) : (
            <>
              <div className="p-6 border rounded-lg border-border bg-secondary/20">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Eye className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{language === 'id' ? getProfileValue('vision_title_id') : visionTitle}</h3>
                </div>
                <p className="text-muted-foreground">{language === 'id' ? getProfileValue('vision_content_id') : visionContent}</p>
              </div>
              <div className="p-6 border rounded-lg border-border bg-secondary/20">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{language === 'id' ? getProfileValue('mission_title_id') : missionTitle}</h3>
                </div>
                <p className="text-muted-foreground">{language === 'id' ? getProfileValue('mission_content_id') : missionContent}</p>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default VisionMissionSection;