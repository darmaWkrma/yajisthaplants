import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { CompanyProfile } from "@/types/database";
import { MadeWithDyad } from "./made-with-dyad";
import { Leaf, Instagram, Facebook, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

const fetchCompanyProfile = async (): Promise<CompanyProfile> => {
  const { data, error } = await supabase.from("company_profile").select("key, value_en");
  if (error) throw new Error(error.message);
  return data.reduce((acc, item) => {
    acc[item.key] = item;
    return acc;
  }, {} as CompanyProfile);
};

const Footer = () => {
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
    <footer className="bg-brand-dark-green text-white">
      <div className="container py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <Leaf className="h-7 w-7 text-brand-yellow" />
              <span className="font-bold text-xl">GardenGlow</span>
            </Link>
            <p className="text-gray-400">
              Bringing your green dreams to life.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/services" className="text-gray-400 hover:text-white">Services</Link></li>
              <li><Link to="/projects" className="text-gray-400 hover:text-white">Projects</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                social.href && social.href !== '#' && (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="text-gray-400 hover:text-white"
                  >
                    <social.icon className="h-6 w-6" />
                  </a>
                )
              ))}
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-6 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} GardenGlow. All rights reserved.</p>
          <MadeWithDyad />
        </div>
      </div>
    </footer>
  );
};

export default Footer;