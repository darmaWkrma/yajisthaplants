import { useAuth } from '@/contexts/AuthProvider';
import { useI18n } from '@/contexts/i18n';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Briefcase, FolderKanban } from 'lucide-react';

const fetchDashboardStats = async () => {
  const { count: servicesCount, error: servicesError } = await supabase
    .from('services')
    .select('*', { count: 'exact', head: true });

  if (servicesError) throw servicesError;

  const { count: projectsCount, error: projectsError } = await supabase
    .from('projects')
    .select('*', { count: 'exact', head: true });

  if (projectsError) throw projectsError;

  return { servicesCount, projectsCount };
};

const AdminDashboard = () => {
  const { profile } = useAuth();
  const { t } = useI18n();
  const { data: stats, isLoading } = useQuery({
    queryKey: ['dashboardStats'],
    queryFn: fetchDashboardStats
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold">
          {t({ en: 'Welcome,', id: 'Selamat Datang,' })} {profile?.full_name || 'Admin'}!
        </h1>
        <p className="text-muted-foreground mt-2">
          {t({
            en: 'Here is a summary of your site content.',
            id: 'Berikut adalah ringkasan konten situs Anda.',
          })}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t({ en: 'Total Services', id: 'Total Layanan' })}</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-8 w-1/4" />
            ) : (
              <div className="text-2xl font-bold">{stats?.servicesCount ?? 0}</div>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t({ en: 'Total Projects', id: 'Total Proyek' })}</CardTitle>
            <FolderKanban className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-8 w-1/4" />
            ) : (
              <div className="text-2xl font-bold">{stats?.projectsCount ?? 0}</div>
            )}
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="text-xl font-semibold">{t({ en: 'Next Steps', id: 'Langkah Selanjutnya' })}</h2>
        <p className="text-muted-foreground mt-2">
          {t({
            en: 'You can manage services, projects, and site settings from the sidebar.',
            id: 'Anda dapat mengelola layanan, proyek, dan pengaturan situs dari menu samping.',
          })}
        </p>
      </div>
    </div>
  );
};

export default AdminDashboard;