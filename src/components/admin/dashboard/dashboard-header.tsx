import { Loader2, RefreshCw } from 'lucide-react';
import { DatePicker } from '@/components/ui/date-picker';
import { Button } from '@/components/ui/button';
import { fmtThDay, todayThYmd, PRESET_LABEL, type RangePreset } from './shared';

const pickerCls = 'h-10 px-3 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-700 outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-400 transition-all';
const PRESETS: RangePreset[] = ['today', '7d', 'month', 'custom'];

export function DashboardHeader({ isRange, preset, onPreset, dateFrom, dateTo, setDateFrom, setDateTo, loading, onRefresh }: {
  isRange: boolean;
  preset: RangePreset; onPreset: (p: RangePreset) => void;
  dateFrom: string; dateTo: string;
  setDateFrom: (v: string) => void; setDateTo: (v: string) => void;
  loading: boolean; onRefresh: () => void;
}) {
  const from = dateFrom || dateTo || todayThYmd();
  const to = dateTo || dateFrom || todayThYmd();
  const label = isRange ? `${fmtThDay(from, false, false)} – ${fmtThDay(to, true)}` : fmtThDay(from, true);

  return (
    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">ภาพรวม</h1>
        <p className="text-sm text-slate-500 mt-1">ข้อมูล ณ วันที่ {label}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {preset === 'custom' && (
          <>
            <DatePicker value={dateFrom} max={dateTo || undefined} onChange={e => setDateFrom(e.target.value)} className={pickerCls} />
            <span className="text-slate-400 text-sm">–</span>
            <DatePicker value={dateTo} min={dateFrom || undefined} onChange={e => setDateTo(e.target.value)} className={pickerCls} />
          </>
        )}
        <div className="flex gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto">
          {PRESETS.map(k => (
            <button key={k} onClick={() => onPreset(k)}
              className={`h-8 px-3.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${preset === k ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>
              {PRESET_LABEL[k]}
            </button>
          ))}
        </div>
        <Button variant="outline" size="icon" onClick={onRefresh} disabled={loading} title="รีเฟรช" aria-label="รีเฟรช" className="size-10 rounded-xl">
          {loading ? <Loader2 className="animate-spin" /> : <RefreshCw />}
        </Button>
      </div>
    </div>
  );
}
