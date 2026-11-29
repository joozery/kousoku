import { Search, LayoutGrid, List, X } from 'lucide-react';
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
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-sm font-bold text-slate-900">ค้นหาและกรองข้อมูล</h2>
          <p className="mt-0.5 text-xs text-slate-500">เลือกสถานะหรือตำแหน่งที่ต้องการดู</p>
        </div>
        {(search || roleFilter !== 'all' || statusFilter !== 'active') && (
          <button type="button" onClick={() => { setSearch(''); setRoleFilter('all'); setStatusFilter('active'); }} className="inline-flex items-center gap-1 self-start text-xs font-semibold text-slate-500 hover:text-slate-900 sm:self-auto">
            <X size={13} /> ล้างตัวกรอง
          </button>
        )}
      </div>

      <div className="mt-4 flex gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1" role="group" aria-label="กรองตามสถานะพนักงาน">
        {statusTabs.map(t => (
          <button key={t.key} type="button" onClick={() => setStatusFilter(t.key)} aria-pressed={statusFilter === t.key}
            className={`flex h-9 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-3 text-xs font-bold transition-colors ${statusFilter === t.key ? 'bg-white text-[#0C2A58] shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>
            {t.label}
            <span className={`rounded-full px-1.5 py-0.5 text-[10px] ${statusFilter === t.key ? 'bg-blue-50 text-blue-700' : 'bg-slate-200/70 text-slate-500'}`}>{t.count}</span>
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative min-w-0 flex-1">
          <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="search" aria-label="ค้นหาพนักงาน" value={search} onChange={e => setSearch(e.target.value)} placeholder="ค้นหาชื่อ รหัสพนักงาน หรือเบอร์โทร" className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-800 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100" />
        </div>
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1 sm:w-48 sm:flex-none">
            <Select
              items={[{ value: 'all', label: 'ทุกตำแหน่ง' }, ...roles.map(r => ({ value: r, label: r }))]}
              value={roleFilter}
              onValueChange={v => setRoleFilter(v ?? 'all')}
            >
              <SelectTrigger aria-label="กรองตามตำแหน่ง" className="w-full rounded-xl border-slate-200 bg-white data-[size=default]:h-11 px-3 text-sm font-medium"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">ทุกตำแหน่ง</SelectItem>
                {roles.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="flex shrink-0 rounded-xl bg-slate-100 p-1" role="group" aria-label="เลือกรูปแบบรายชื่อ">
            <button type="button" onClick={() => setView('cards')} aria-label="มุมมองการ์ด" aria-pressed={view === 'cards'} className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${view === 'cards' ? 'bg-white text-[#0C2A58] shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}><LayoutGrid size={16} /></button>
            <button type="button" onClick={() => setView('table')} aria-label="มุมมองตาราง" aria-pressed={view === 'table'} className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${view === 'table' ? 'bg-white text-[#0C2A58] shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}><List size={16} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
