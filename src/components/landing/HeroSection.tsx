import { useI18n } from "@/contexts/i18n";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const HeroSection = () => {
  const { t } = useI18n();

  return (
    <section className="relative w-full py-32 md:py-48 text-center overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-3xl animate-pulse" />
      
      <div className="relative container mx-auto z-10 px-4">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
          {t({ en: "Landscape & Gardening", id: "Lanskap & Pertamanan" })}
        </h1>
        <p className="mt-4 text-base sm:text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
          {t({ en: "We design, build, and maintain beautiful, sustainable outdoor spaces.", id: "Kami merancang, membangun, dan memelihara ruang luar yang indah dan berkelanjutan." })}
        </p>
        <div className="mt-8">
          <Button
            asChild
            size="lg"
            className="bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-transform hover:scale-105"
          >
            <Link to="/contact">{t({ en: "Contact Us Now", id: "Hubungi Kami Sekarang" })}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;