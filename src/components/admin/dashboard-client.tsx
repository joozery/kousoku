'use client';

import { useEffect, useRef, useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { rangeForPreset, type DashboardData, type RangePreset } from './dashboard/shared';
import { QuickActions } from './dashboard/quick-actions';
import { DashboardHeader } from './dashboard/dashboard-header';
import { SummaryCards } from './dashboard/summary-cards';
import { CashFlowChart } from './dashboard/cash-flow-chart';
import { CategoryChart } from './dashboard/category-chart';
import { RecentDocsTable } from './dashboard/recent-docs-table';
import { LowStockCard } from './dashboard/low-stock-card';

export function DashboardClient({ initialData }: { initialData: DashboardData }) {
  const [data, setData] = useState<DashboardData | null>(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [dateFrom, setDateFrom] = useState<string>(''); // YYYY-MM-DD
  const [dateTo, setDateTo] = useState<string>('');
  const [preset, setPreset] = useState<RangePreset>('today');

  function choosePreset(p: RangePreset) {
    setPreset(p);
    if (p === 'custom') return;
    const r = rangeForPreset(p);
    setDateFrom(r.from);
    setDateTo(r.to);
  }

  function load(from: string, to: string) {
    const params = new URLSearchParams();
    if (from) params.set('dateFrom', from);
    if (to) params.set('dateTo', to);
    const qs = params.toString();
    setLoading(true);
    fetch(qs ? `/api/admin/dashboard?${qs}` : '/api/admin/dashboard')
      .then(r => r.json())
      .then(d => { setData(d); setError(''); })
      .catch(() => setError('โหลดข้อมูลไม่ได้'))
      .finally(() => setLoading(false));
  }

  const firstRun = useRef(true);
  useEffect(() => {
    // รอบแรกใช้ข้อมูลที่เซิร์ฟเวอร์ดึงมาให้แล้ว ไม่ต้อง fetch ซ้ำ
    if (firstRun.current) { firstRun.current = false; return; }
    load(dateFrom, dateTo);
  }, [dateFrom, dateTo]);

  if (error || !data) return (
    <div className="flex items-center justify-center h-64 text-red-400 gap-2">
      <AlertTriangle size={20} />{error || 'ไม่พบข้อมูล'}
    </div>
  );

  const { summary, recentDocs, lowStock, chartData, categoryData } = data;

  return (
    <div className="w-full space-y-6">
      <DashboardHeader
        isRange={summary.isRange}
        preset={preset} onPreset={choosePreset}
        dateFrom={dateFrom} dateTo={dateTo}
        setDateFrom={setDateFrom} setDateTo={setDateTo}
        loading={loading} onRefresh={() => load(dateFrom, dateTo)}
      />

      <QuickActions />

      <SummaryCards summary={summary} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <CashFlowChart chartData={chartData} />
        <CategoryChart categoryData={categoryData} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <RecentDocsTable recentDocs={recentDocs} />
        <LowStockCard lowStock={lowStock} />
      </div>

      <div className="text-xs text-slate-400 pt-2 flex justify-between">
        <span>© {new Date().getFullYear()} Kosoku สงวนลิขสิทธิ์ทุกประการ</span>
        <span>เวอร์ชั่น 1.0.0</span>
      </div>
    </div>
  );
}
