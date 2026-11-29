import { getDashboardData } from '@/lib/dashboard';
import { DashboardClient } from '@/components/admin/dashboard-client';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const initialData = JSON.parse(JSON.stringify(await getDashboardData()));
  return <DashboardClient initialData={initialData} />;
}
