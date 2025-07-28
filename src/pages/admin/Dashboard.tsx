import { useAuth } from '@/contexts/AuthProvider';
import { useI18n } from '@/contexts/i18n';

const AdminDashboard = () => {
  const { profile } = useAuth();
  const { t } = useI18n();

  return (
    <div>
      <h1 className="text-3xl font-bold">
        {t({ en: 'Welcome,', id: 'Selamat Datang,' })} {profile?.full_name || 'Admin'}!
      </h1>
      <p className="text-muted-foreground mt-2">
        {t({
          en: 'This is your admin dashboard. You can manage services, projects, and site settings from the sidebar.',
          id: 'Ini adalah dasbor admin Anda. Anda dapat mengelola layanan, proyek, dan pengaturan situs dari menu samping.',
        })}
      </p>
    </div>
  );
};

export default AdminDashboard;