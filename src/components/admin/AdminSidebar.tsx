import { NavLink, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { LayoutDashboard, Briefcase, FolderKanban, Settings, LogOut, Leaf } from 'lucide-react';
import { useI18n } from '@/contexts/i18n';
import { useQueryClient } from '@tanstack/react-query';
import { showError } from '@/utils/toast';

const adminNavLinks = [
  { to: '/admin/dashboard', icon: LayoutDashboard, label: { en: 'Dashboard', id: 'Dasbor' } },
  { to: '/admin/services', icon: Briefcase, label: { en: 'Services', id: 'Layanan' } },
  { to: '/admin/projects', icon: FolderKanban, label: { en: 'Projects', id: 'Proyek' } },
  { to: '/admin/settings', icon: Settings, label: { en: 'Settings', id: 'Pengaturan' } },
];

const AdminSidebar = () => {
  const navigate = useNavigate();
  const { t } = useI18n();
  const queryClient = useQueryClient();

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      showError(t({ en: 'Logout failed', id: 'Gagal keluar' }));
      console.error('Error logging out:', error);
    } else {
      queryClient.clear();
      navigate('/login');
    }
  };

  return (
    <div className="flex h-full max-h-screen flex-col">
      <div className="h-14 flex items-center border-b px-4">
        <NavLink to="/admin/dashboard" className="flex items-center gap-2 font-semibold">
          <Leaf className="h-6 w-6 text-primary" />
          <span className="">Admin Panel</span>
        </NavLink>
      </div>
      <nav className="flex-grow p-4 space-y-2">
        {adminNavLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary ${
                isActive && 'bg-muted text-primary'
              }`
            }
          >
            <link.icon className="h-4 w-4" />
            {t(link.label)}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto p-4 border-t">
        <Button variant="ghost" className="w-full justify-start gap-3" onClick={handleLogout}>
          <LogOut className="h-5 w-5" />
          {t({ en: 'Logout', id: 'Keluar' })}
        </Button>
      </div>
    </div>
  );
};

export default AdminSidebar;