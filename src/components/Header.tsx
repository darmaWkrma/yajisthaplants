import { Link, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/contexts/i18n";
import { Globe, Menu, Leaf } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useAuth } from "@/contexts/AuthProvider";

const navLinks = [
  { to: "/", en: "Home", id: "Beranda" },
  { to: "/services", en: "Services", id: "Layanan" },
  { to: "/projects", en: "Projects", id: "Proyek" },
  { to: "/contact", en: "Contact", id: "Kontak" },
];

const Header = () => {
  const { language, setLanguage, t } = useI18n();
  const { user, profile } = useAuth();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'id' : 'en');
  };

  const NavItems = ({ isMobile = false }: { isMobile?: boolean }) => (
    <>
      {navLinks.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) =>
            `transition-colors hover:text-primary ${
              isActive ? "text-primary font-semibold" : "text-foreground/70"
            } ${isMobile ? "text-lg" : "text-sm"}`
          }
        >
          {t({ en: link.en, id: link.id })}
        </NavLink>
      ))}
      {profile?.role === 'admin' && (
        <NavLink
          to="/admin"
          className={({ isActive }) =>
            `transition-colors hover:text-primary ${
              isActive ? "text-primary font-semibold" : "text-foreground/70"
            } ${isMobile ? "text-lg" : "text-sm"}`
          }
        >
          Admin
        </NavLink>
      )}
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link to="/" className="mr-6 flex items-center space-x-2">
          <Leaf className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg">Yajistha Plant</span>
        </Link>
        <nav className="hidden md:flex items-center space-x-6 font-medium">
          <NavItems />
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Button variant="ghost" size="icon" onClick={toggleLanguage}>
            <Globe className="h-5 w-5" />
            <span className="sr-only">Toggle language</span>
          </Button>
          {user ? (
             <Link to={profile?.role === 'admin' ? '/admin' : '/'}><Button variant="outline">{t({en: "Dashboard", id: "Dasbor"})}</Button></Link>
          ) : (
            <Link to="/login"><Button>{t({en: "Login", id: "Masuk"})}</Button></Link>
          )}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <nav className="flex flex-col space-y-6 mt-8">
                  <NavItems isMobile />
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;