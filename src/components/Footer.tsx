import { useI18n } from "@/contexts/i18n";
import { MadeWithDyad } from "./made-with-dyad";
import { Leaf } from "lucide-react";

const Footer = () => {
  const { t } = useI18n();
  return (
    <footer className="bg-secondary">
      <div className="container py-8 text-secondary-foreground">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <div className="mb-4 md:mb-0">
            <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
              <Leaf className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg">Yajistha Plant</span>
            </div>
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} Yajistha Plant. {t({ en: "All rights reserved.", id: "Hak cipta dilindungi." })}
            </p>
          </div>
          <div className="text-sm">
            <MadeWithDyad />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;