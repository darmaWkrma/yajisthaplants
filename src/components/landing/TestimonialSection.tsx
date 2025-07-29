import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Project } from "@/types/database";
import { useI18n } from "@/contexts/i18n";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "../ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertTriangle, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const fetchTestimonials = async (): Promise<Project[]> => {
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .not("testimonial_en", "is", null)
    .not("testimonial_id", "is", null)
    .limit(2);
  if (error) throw new Error(error.message);
  return data || [];
};

const getInitials = (name: string | null | undefined) => {
  if (!name) return "??";
  return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
}

const TestimonialSection = () => {
  const { t, language } = useI18n();
  const { data: testimonials, isLoading, isError } = useQuery({
    queryKey: ["testimonials"],
    queryFn: fetchTestimonials,
  });

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">{t({ en: "What Our Clients Say", id: "Kata Klien Kami" })}</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {isLoading ? (
            Array.from({ length: 2 }).map((_, index) => (
              <Card key={index} className="p-6">
                <div className="flex items-center mb-4">
                  <Skeleton className="h-12 w-12 rounded-full" />
                  <Skeleton className="h-6 w-24 ml-4" />
                </div>
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-5/6" />
              </Card>
            ))
          ) : isError ? (
            <div className="md:col-span-2">
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>{t({ en: "Error", id: "Kesalahan" })}</AlertTitle>
                <AlertDescription>
                  {t({ en: "Could not load testimonials.", id: "Tidak dapat memuat testimoni." })}
                </AlertDescription>
              </Alert>
            </div>
          ) : testimonials && testimonials.length > 0 ? (
            testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6">
                <CardContent className="p-0">
                  <div className="flex text-yellow-400 mb-4">
                    {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" />)}
                  </div>
                  <blockquote className="italic text-foreground mb-4">
                    "{language === 'id' ? testimonial.testimonial_id : testimonial.testimonial_en}"
                  </blockquote>
                  <div className="flex items-center">
                    <Avatar>
                      <AvatarImage src={testimonial.image_url || ''} alt={testimonial.client_name || ''} />
                      <AvatarFallback>{getInitials(testimonial.client_name)}</AvatarFallback>
                    </Avatar>
                    <p className="ml-4 font-semibold">{testimonial.client_name}</p>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="md:col-span-2 text-center text-muted-foreground">
              {t({ en: "No testimonials yet.", id: "Belum ada testimoni." })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;