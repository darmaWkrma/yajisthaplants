import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/contexts/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { CompanyProfile } from "@/types/database";
import { Mail, Phone, MapPin } from "lucide-react";
import ContactForm from "@/components/ContactForm";

const fetchCompanyProfile = async (): Promise<CompanyProfile> => {
  const { data, error } = await supabase.from("company_profile").select("key, value_en, value_id");
  if (error) throw new Error(error.message);
  return data.reduce((acc, item) => {
    acc[item.key] = item;
    return acc;
  }, {} as CompanyProfile);
};

const ContactPage = () => {
  const { t, language } = useI18n();
  const { data: profile, isLoading } = useQuery({
    queryKey: ["company_profile"],
    queryFn: fetchCompanyProfile,
  });

  const getProfileValue = (key: string) => {
    if (!profile || !profile[key]) return '';
    return language === 'id' ? profile[key].value_id : profile[key].value_en;
  }

  const contactInfo = [
    {
      icon: Mail,
      title: { en: "Email", id: "Email" },
      valueKey: "contact_email",
      href: `mailto:${getProfileValue("contact_email")}`,
    },
    {
      icon: Phone,
      title: { en: "Phone", id: "Telepon" },
      valueKey: "contact_phone",
      href: `tel:${getProfileValue("contact_phone")}`,
    },
    {
      icon: MapPin,
      title: { en: "Address", id: "Alamat" },
      valueKey: "address",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-primary">
          {t({ en: "Get In Touch", id: "Hubungi Kami" })}
        </h1>
        <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
          {t({ en: "We'd love to hear from you. Send us a message or find our contact details below.", id: "Kami ingin mendengar dari Anda. Kirimkan pesan atau temukan detail kontak kami di bawah." })}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Contact Info */}
        <div className="space-y-8">
          <h2 className="text-2xl font-semibold">{t({ en: "Contact Information", id: "Informasi Kontak" })}</h2>
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4">
                <Skeleton className="h-12 w-12 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="h-5 w-20" />
                  <Skeleton className="h-4 w-32" />
                </div>
              </div>
            ))
          ) : (
            contactInfo.map((item, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{t(item.title)}</h3>
                  <a href={item.href} className="text-muted-foreground hover:text-primary transition-colors">
                    {getProfileValue(item.valueKey)}
                  </a>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Contact Form */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>{t({ en: "Send us a Message", id: "Kirimkan Kami Pesan" })}</CardTitle>
            </CardHeader>
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;