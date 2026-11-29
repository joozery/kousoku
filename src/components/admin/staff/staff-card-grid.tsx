import { Phone, CalendarDays, Banknote } from 'lucide-react';
import type { EmployeeRow } from '@/lib/employees';
import type { EmpRole } from '@/models/Employee';
import { ROLE_LABELS, STATUS_LABELS, STATUS_STYLE, fmtBaht, fmtDate, avatarColor, initialOf } from './shared';
import { StaffRowActions } from './staff-row-actions';

export function StaffCardGrid({ rows, onEdit, onDelete }: { rows: EmployeeRow[]; onEdit: (s: EmployeeRow) => void; onDelete: (s: EmployeeRow) => void }) {
  return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {rows.map(s => (
            <article key={s.id} className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md ${s.status === 'resigned' ? 'opacity-75' : ''}`}>
              <div className="flex items-start gap-3">
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-lg font-black ${avatarColor(s.empId || s.name)}`}>{initialOf(s.name)}</div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-bold text-slate-900">{s.name}</h3>
                  <p className="mt-0.5 truncate text-xs text-slate-500">{s.nickname ? `${s.nickname} · ` : ''}{s.empId}</p>
                </div>
                <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ${STATUS_STYLE[s.status]}`}>{STATUS_LABELS[s.status]}</span>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5">
                <span className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700">{ROLE_LABELS[s.role as EmpRole] || s.role}</span>
                <span className={`rounded-md px-2.5 py-1 text-[11px] font-semibold ${s.employeeType === 'parttime' ? 'bg-amber-50 text-amber-700' : 'bg-blue-50 text-blue-700'}`}>{s.employeeType === 'parttime' ? 'พาร์ทไทม์' : 'ประจำ'}</span>
              </div>

              <div className="mt-4 space-y-2.5 text-xs text-slate-600">
                <div className="flex items-center gap-2.5"><Phone size={15} className="shrink-0 text-slate-400" />{s.phone || <span className="text-slate-400">ไม่มีเบอร์ติดต่อ</span>}</div>
                <div className="flex items-center gap-2.5"><CalendarDays size={15} className="shrink-0 text-slate-400" />เริ่มงาน {fmtDate(s.startDate)}</div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <div className="min-w-0">
                  <p className="text-[11px] text-slate-400">เงินเดือนพื้นฐาน</p>
                  <div className="mt-0.5 flex items-center gap-1.5">
                    <Banknote size={16} className="shrink-0 text-emerald-600" />
                    <span className="truncate font-black text-slate-900">{fmtBaht(s.baseSalary)}</span>
                    <span className="text-[11px] text-slate-400">/ เดือน</span>
                  </div>
                </div>
                <StaffRowActions onEdit={() => onEdit(s)} onDelete={() => onDelete(s)} />
              </div>
            </article>
          ))}
        </div>
  );
}
