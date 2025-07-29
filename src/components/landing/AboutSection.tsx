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
  const { t, language } = useI18n();
  const { data: profile, isLoading } = useQuery({
    queryKey: ["company_profile"],
    queryFn: fetchCompanyProfile,
  });

  const getProfileValue = (key: string) => {
    if (!profile || !profile[key]) return '';
    return language === 'id' ? profile[key].value_id : profile[key].value_en;
  }

  const title = getProfileValue('about_us_title');
  const content = getProfileValue('about_us_content');
  const missionTitle = getProfileValue('mission_title');
  const missionContent = getProfileValue('mission_content');
  const visionTitle = getProfileValue('vision_title');
  const visionContent = getProfileValue('vision_content');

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
                {title || t({ en: "The Story Behind Our Landscaping Excellence", id: "Kisah di Balik Keunggulan Lanskap Kami" })}
              </h2>
              <p className="mt-4 text-gray-600">
                {content || t({ en: "Founded with a passion for nature and design, our company has grown from a small local team to a leading landscaping service. We believe every outdoor space has the potential to be a sanctuary.", id: "Didirikan dengan hasrat terhadap alam dan desain, perusahaan kami telah berkembang dari tim lokal kecil menjadi layanan lanskap terkemuka. Kami percaya setiap ruang luar memiliki potensi untuk menjadi tempat perlindungan." })}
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
                    <CardTitle>{missionTitle || t({ en: "Our Mission", id: "Misi Kami" })}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {missionContent || t({ en: "To create beautiful and sustainable landscapes that enrich lives and connect people with nature.", id: "Menciptakan lanskap yang indah dan berkelanjutan yang memperkaya kehidupan dan menghubungkan orang dengan alam." })}
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex-row items-center gap-4">
                    <Eye className="w-8 h-8 text-primary" />
                    <CardTitle>{visionTitle || t({ en: "Our Vision", id: "Visi Kami" })}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {visionContent || t({ en: "To be the most trusted and innovative landscaping partner, renowned for our design and quality.", id: "Menjadi mitra lanskap yang paling tepercaya dan inovatif, terkenal dengan desain dan kualitas kami." })}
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