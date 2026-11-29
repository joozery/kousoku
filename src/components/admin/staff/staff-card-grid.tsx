import { Phone, CalendarDays, Banknote } from 'lucide-react';
import type { EmployeeRow } from '@/lib/employees';
import type { EmpRole } from '@/models/Employee';
import { ROLE_LABELS, STATUS_LABELS, STATUS_STYLE, fmtBaht, fmtDate, avatarColor, initialOf } from './shared';
import { StaffRowActions } from './staff-row-actions';

export function StaffCardGrid({ rows, onEdit, onDelete }: { rows: EmployeeRow[]; onEdit: (s: EmployeeRow) => void; onDelete: (s: EmployeeRow) => void }) {
  return (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {rows.map(s => (
            <div key={s.id} className={`bg-white rounded-2xl border border-slate-200 p-5 hover:shadow-md hover:border-slate-300 transition-all ${s.status === 'resigned' ? 'opacity-70' : ''}`}>
              <div className="flex items-start gap-3.5">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-black shrink-0 ${avatarColor(s.empId || s.name)}`}>{initialOf(s.name)}</div>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-slate-900 truncate">{s.name}</p>
                  <p className="text-xs text-slate-500 truncate">{s.nickname ? `${s.nickname} · ` : ''}{s.empId}</p>
                </div>
                <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0 ${STATUS_STYLE[s.status]}`}>{STATUS_LABELS[s.status]}</span>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-4">
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">{ROLE_LABELS[s.role as EmpRole] || s.role}</span>
                <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${s.employeeType === 'parttime' ? 'bg-amber-50 text-amber-700' : 'bg-blue-50 text-blue-600'}`}>{s.employeeType === 'parttime' ? 'พาร์ทไทม์' : 'ประจำ'}</span>
              </div>

              <div className="mt-4 space-y-2 text-xs text-slate-600">
                <div className="flex items-center gap-2"><Phone size={13} className="text-slate-400 shrink-0" />{s.phone || <span className="text-slate-300">—</span>}</div>
                <div className="flex items-center gap-2"><CalendarDays size={13} className="text-slate-400 shrink-0" />เริ่มงาน {fmtDate(s.startDate)}</div>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Banknote size={16} className="text-green-600" />
                  <span className="font-black text-slate-900">{fmtBaht(s.baseSalary)}</span>
                  <span className="text-[11px] text-slate-400">/ เดือน</span>
                </div>
                <StaffRowActions onEdit={() => onEdit(s)} onDelete={() => onDelete(s)} />
              </div>
            </div>
          ))}
        </div>
  );
}
