import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/contexts/i18n";
import { CompanyProfile } from "@/types/database";
import { Skeleton } from "@/components/ui/skeleton";
import { Eye, Target } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// Fetch only the required data for vision and mission
const fetchVisionMissionData = async (): Promise<CompanyProfile> => {
  const { data, error } = await supabase
    .from("company_profile")
    .select("key, value_en, value_id")
    .in('key', ['mission_title', 'mission_content', 'vision_title', 'vision_content']);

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

  const getProfileValue = (key: string) => {
    if (!profile || !profile[key]) return '';
    return language === 'id' ? profile[key].value_id : profile[key].value_en;
  };

  const visionTitle = getProfileValue('vision_title') || t({ en: 'Our Vision', id: 'Visi Kami' });
  const visionContent = getProfileValue('vision_content');
  const missionTitle = getProfileValue('mission_title') || t({ en: 'Our Mission', id: 'Misi Kami' });
  const missionContent = getProfileValue('mission_content');

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8">
          {isLoading ? (
            <>
              <Card><CardHeader><Skeleton className="h-8 w-32" /></CardHeader><CardContent><Skeleton className="h-20 w-full" /></CardContent></Card>
              <Card><CardHeader><Skeleton className="h-8 w-32" /></CardHeader><CardContent><Skeleton className="h-20 w-full" /></CardContent></Card>
            </>
          ) : (
            <>
              <Card className="p-6">
                <CardHeader className="flex flex-row items-center gap-4 p-0 mb-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Eye className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-semibold">{visionTitle}</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <p className="text-muted-foreground">{visionContent}</p>
                </CardContent>
              </Card>
              <Card className="p-6">
                <CardHeader className="flex flex-row items-center gap-4 p-0 mb-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-semibold">{missionTitle}</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <p className="text-muted-foreground">{missionContent}</p>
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