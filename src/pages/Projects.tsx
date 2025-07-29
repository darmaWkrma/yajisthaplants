import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/contexts/i18n";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Project } from "@/types/database";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

const fetchProjects = async (): Promise<Project[]> => {
  const { data, error } = await supabase.from("projects").select("*").order('id', { ascending: false });
  if (error) throw new Error(error.message);
  return data || [];
};

const ProjectsPage = () => {
  const { t, language } = useI18n();
  const { data: projects, isLoading, isError, refetch } = useQuery({
    queryKey: ["projects"],
    queryFn: fetchProjects,
    retry: false,
  });

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-primary">
          {t({ en: "Our Projects", id: "Proyek Kami" })}
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          {t({ en: "A showcase of our passion for greenery.", id: "Sebuah pameran dari semangat kami untuk penghijauan." })}
        </p>
      </div>

      {isLoading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i}>
              <Skeleton className="h-48 w-full" />
              <CardHeader>
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-6 w-1/2" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-5/6" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : isError ? (
        <div className="text-center py-10">
          <Alert variant="destructive" className="max-w-md mx-auto">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>{t({ en: "Error", id: "Kesalahan" })}</AlertTitle>
            <AlertDescription>
              {t({ en: "Failed to load projects data.", id: "Gagal memuat data proyek." })}
            </AlertDescription>
          </Alert>
          <Button onClick={() => refetch()} className="mt-4">
            {t({ en: "Try Again", id: "Coba Lagi" })}
          </Button>
        </div>
      ) : projects && projects.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Card key={project.id} className="overflow-hidden group transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="relative">
                <img
                  src={project.image_url || 'https://images.unsplash.com/photo-1587334274328-64186a80a93d?q=80&w=1974&auto=format&fit=crop'}
                  alt={language === 'id' ? project.title_id : project.title_en}
                  className="w-full h-48 object-cover"
                />
                 <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <p className="text-white font-semibold tracking-wider">{t({en: "Our Work", id: "Karya Kami"})}</p>
                </div>
              </div>
              <CardHeader>
                <CardTitle>{language === 'id' ? project.title_id : project.title_en}</CardTitle>
                {project.client_name && <CardDescription>{t({en: "Client:", id: "Klien:"})} <span className="font-medium text-foreground">{project.client_name}</span></CardDescription>}
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm mb-4">
                  {language === 'id' ? project.description_id : project.description_en}
                </p>
                {(project.testimonial_id || project.testimonial_en) && (
                  <blockquote className="border-l-4 border-primary bg-primary/10 p-4 italic text-sm text-foreground/90 rounded-r-md">
                    "{language === 'id' ? project.testimonial_id : project.testimonial_en}"
                  </blockquote>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
            <p className="text-muted-foreground">{t({ en: "No projects available at the moment. Please check back later.", id: "Saat ini belum ada proyek yang tersedia. Silakan periksa kembali nanti." })}</p>
        </div>
      )}
    </div>
  );
};

export default ProjectsPage;