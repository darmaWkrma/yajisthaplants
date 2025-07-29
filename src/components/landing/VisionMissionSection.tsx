import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/contexts/i18n";
import { CompanyProfile } from "@/types/database";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
    <section className="py-24 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8">
          {isLoading ? (
            <>
              <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                  <Skeleton className="h-12 w-12 rounded-lg" />
                  <Skeleton className="h-8 w-32" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-5/6" />
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                  <Skeleton className="h-12 w-12 rounded-lg" />
                  <Skeleton className="h-8 w-32" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-5/6" />
                </CardContent>
              </Card>
            </>
          ) : (
            <>
              <Card className="p-2">
                <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Eye className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>{language === 'id' ? getProfileValue('vision_title_id') : visionTitle}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{language === 'id' ? getProfileValue('vision_content_id') : visionContent}</p>
                </CardContent>
              </Card>
              <Card className="p-2">
                <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>{language === 'id' ? getProfileValue('mission_title_id') : missionTitle}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{language === 'id' ? getProfileValue('mission_content_id') : missionContent}</p>
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default VisionMissionSection;