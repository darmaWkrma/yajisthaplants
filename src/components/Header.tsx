import { Link, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/contexts/i18n";
import { Globe, Menu, Leaf, LogOut } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useAuth } from "@/contexts/AuthProvider";
import { supabase } from "@/integrations/supabase/client";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useQueryClient } from "@tanstack/react-query";
import { showError } from "@/utils/toast";

const navLinks = [
  { to: "/", en: "Home", id: "Beranda" },
  { to: "/services", en: "Services", id: "Layanan" },
  { to: "/projects", en: "Projects", id: "Proyek" },
  { to: "/collection", en: "Collection", id: "Koleksi" },
  { to: "/contact", en: "Contact", id: "Kontak" },
];

const Header = () => {
  const { language, setLanguage, t } = useI18n();
  const { user, profile } = useAuth();
  const queryClient = useQueryClient();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'id' : 'en');
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      showError(t({ en: "Logout failed", id: "Gagal keluar" }));
      console.error("Error logging out:", error);
    } else {
      queryClient.clear();
    }
  };

  const getInitials = (name: string | null | undefined) => {
    if (!name) return "??";
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  }

  const NavItems = ({ isMobile = false }: { isMobile?: boolean }) => (
    <>
      {navLinks.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) =>
            `transition-colors hover:text-primary ${
              isActive ? "text-primary font-semibold" : "text-foreground/60"
            } ${isMobile ? "text-lg" : "text-sm font-medium"}`
          }
        >
          {t({ en: link.en, id: link.id })}
        </NavLink>
      ))}
      {profile?.role === 'admin' && (
        <NavLink
          to="/admin/dashboard"
          className={({ isActive }) =>
            `transition-colors hover:text-primary ${
              isActive ? "text-primary font-semibold" : "text-foreground/60"
            } ${isMobile ? "text-lg" : "text-sm font-medium"}`
          }
        >
          Admin
        </NavLink>
      )}
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link to="/" className="mr-6 flex items-center space-x-2">
          <Leaf className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg">Yajistha Plant</span>
        </Link>
        <nav className="hidden md:flex items-center space-x-6">
          <NavItems />
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Button variant="ghost" size="icon" onClick={toggleLanguage}>
            <Globe className="h-5 w-5" />
            <span className="sr-only">Toggle language</span>
          </Button>
          {user && profile ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={profile.avatar_url || ''} alt={profile.full_name || 'User'} />
                    <AvatarFallback>{getInitials(profile.full_name)}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{profile.full_name}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to={profile.role === 'admin' ? '/admin/dashboard' : '/'}>
                    {t({en: "Dashboard", id: "Dasbor"})}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>{t({en: "Log out", id: "Keluar"})}</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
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