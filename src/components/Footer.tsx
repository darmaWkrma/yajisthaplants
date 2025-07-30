import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { CompanyProfile } from "@/types/database";
import { MadeWithKrama } from "./made-with-krama";
import { Leaf, Instagram, Facebook, Youtube } from "lucide-react";
import { Link } from "react-router-dom";
import { useI18n } from "@/contexts/i18n";

const fetchCompanyProfile = async (): Promise<CompanyProfile> => {
  const { data, error } = await supabase.from("company_profile").select("key, value_en, value_id");
  if (error) throw new Error(error.message);
  return data.reduce((acc, item) => {
    acc[item.key] = item;
    return acc;
  }, {} as CompanyProfile);
};

const navLinks = [
  { to: "/", en: "Home", id: "Beranda" },
  { to: "/services", en: "Services", id: "Layanan" },
  { to: "/projects", en: "Projects", id: "Proyek" },
  { to: "/collection", en: "Collection", id: "Koleksi" },
  { to: "/contact", en: "Contact", id: "Kontak" },
];

const Footer = () => {
  const { t } = useI18n();
  const { data: profile } = useQuery({
    queryKey: ["company_profile"],
    queryFn: fetchCompanyProfile,
  });

  const socialLinks = [
    { href: profile?.['social_instagram']?.value_en || '#', icon: Instagram, label: "Instagram" },
    { href: profile?.['social_facebook']?.value_en || '#', icon: Facebook, label: "Facebook" },
    { href: profile?.['social_tiktok']?.value_en || '#', icon: Youtube, label: "TikTok" },
  ];

  return (
    <footer className="bg-secondary/40 border-t border-border">
      <div className="container py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <Leaf className="h-7 w-7 text-primary" />
              <span className="font-bold text-xl">Yajistha Plant</span>
            </Link>
            <p className="text-muted-foreground max-w-md">
              {t({ en: "Bringing your green dreams to life with passion, expertise, and sustainable practices.", id: "Mewujudkan impian hijau Anda dengan semangat, keahlian, dan praktik berkelanjutan."})}
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-4">{t({ en: "Quick Links", id: "Tautan Cepat" })}</h3>
            <ul className="space-y-2">
              {navLinks.map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="text-muted-foreground hover:text-primary">
                    {t({ en: link.en, id: link.id })}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-4">{t({ en: "Follow Us", id: "Ikuti Kami" })}</h3>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                social.href && social.href !== '#' && (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="text-muted-foreground hover:text-primary"
                  >
                    <social.icon className="h-6 w-6" />
                  </a>
                )
              ))}
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-6 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Yajistha Plant. {t({ en: "All rights reserved.", id: "Hak cipta dilindungi." })}</p>
          <MadeWithKrama />
        </div>
      </div>
    </footer>
  );
};

export default Footer;