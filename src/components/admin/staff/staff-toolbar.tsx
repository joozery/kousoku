import { Search, LayoutGrid, List } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { EmployeeRow } from '@/lib/employees';

export type StatusFilter = 'all' | EmployeeRow['status'];
export type StaffView = 'cards' | 'table';

export function StaffToolbar({ counts, statusFilter, setStatusFilter, search, setSearch, roleFilter, setRoleFilter, roles, view, setView }: {
  counts: { active: number; onLeave: number; resigned: number; all: number };
  statusFilter: StatusFilter; setStatusFilter: (v: StatusFilter) => void;
  search: string; setSearch: (v: string) => void;
  roleFilter: string; setRoleFilter: (v: string) => void;
  roles: string[];
  view: StaffView; setView: (v: StaffView) => void;
}) {
  const statusTabs: { key: StatusFilter; label: string; count: number }[] = [
    { key: 'active',   label: 'ทำงานอยู่', count: counts.active },
    { key: 'on_leave', label: 'ลาพัก',     count: counts.onLeave },
    { key: 'resigned', label: 'ลาออก',     count: counts.resigned },
    { key: 'all',      label: 'ทั้งหมด',   count: counts.all },
  ];

  return (
    <>
      <div className="flex flex-col gap-3 mb-5">
        <div className="flex flex-col lg:flex-row gap-3 lg:items-center justify-between">
          <div className="flex gap-1 p-1 bg-slate-100 rounded-xl w-full lg:w-auto overflow-x-auto">
            {statusTabs.map(t => (
              <button key={t.key} onClick={() => setStatusFilter(t.key)}
                className={`h-8 px-3.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors flex items-center gap-1.5 ${statusFilter === t.key ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>
                {t.label}
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${statusFilter === t.key ? 'bg-green-100 text-green-700' : 'bg-slate-200/70 text-slate-500'}`}>{t.count}</span>
              </button>
            ))}
          </div>
          <div className="flex gap-3 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-72">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="ค้นหาชื่อ, รหัส, เบอร์โทร..." className="w-full h-10 pl-10 pr-4 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-400 transition-colors" />
            </div>
            <Select
              items={[{ value: 'all', label: 'ทุกตำแหน่ง' }, ...roles.map(r => ({ value: r, label: r }))]}
              value={roleFilter}
              onValueChange={v => setRoleFilter(v ?? 'all')}
            >
              <SelectTrigger className="w-44 rounded-xl border-slate-200 bg-white data-[size=default]:h-10 px-3 text-sm font-medium"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">ทุกตำแหน่ง</SelectItem>
                {roles.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
              </SelectContent>
            </Select>
            <div className="hidden sm:flex p-1 bg-slate-100 rounded-xl shrink-0">
              <button onClick={() => setView('cards')} title="มุมมองการ์ด" className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${view === 'cards' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-700'}`}><LayoutGrid size={15} /></button>
              <button onClick={() => setView('table')} title="มุมมองตาราง" className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${view === 'table' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-700'}`}><List size={15} /></button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
