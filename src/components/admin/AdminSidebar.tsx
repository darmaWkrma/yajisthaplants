import { NavLink, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { LayoutDashboard, Briefcase, FolderKanban, Settings, LogOut, Leaf } from 'lucide-react';
import { useI18n } from '@/contexts/i18n';

const adminNavLinks = [
  { to: '/admin/dashboard', icon: LayoutDashboard, label: { en: 'Dashboard', id: 'Dasbor' } },
  { to: '/admin/services', icon: Briefcase, label: { en: 'Services', id: 'Layanan' } },
  { to: '/admin/projects', icon: FolderKanban, label: { en: 'Projects', id: 'Proyek' } },
  { to: '/admin/settings', icon: Settings, label: { en: 'Settings', id: 'Pengaturan' } },
];

const AdminSidebar = () => {
  const navigate = useNavigate();
  const { t } = useI18n();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  return (
    <aside className="w-64 flex-shrink-0 bg-secondary/50 border-r flex flex-col">
      <div className="h-16 flex items-center justify-center border-b px-4">
        <Leaf className="h-6 w-6 text-primary mr-2" />
        <span className="font-bold text-lg">Admin Panel</span>
      </div>
      <nav className="flex-grow p-4">
        <ul className="space-y-2">
          {adminNavLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                  }`
                }
              >
                <link.icon className="h-5 w-5" />
                {t(link.label)}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="p-4 border-t">
        <Button variant="ghost" className="w-full justify-start gap-3" onClick={handleLogout}>
          <LogOut className="h-5 w-5" />
          {t({ en: 'Logout', id: 'Keluar' })}
        </Button>
      </div>
    </aside>
  );
};

export default AdminSidebar;