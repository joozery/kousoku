import type { EmployeeRow } from '@/lib/employees';
import type { EmpRole } from '@/models/Employee';
import { ROLE_LABELS, STATUS_LABELS, STATUS_STYLE, fmtBaht, fmtDate, avatarColor, initialOf } from './shared';
import { StaffRowActions } from './staff-row-actions';

export function StaffTable({ rows, onEdit, onDelete }: { rows: EmployeeRow[]; onEdit: (s: EmployeeRow) => void; onDelete: (s: EmployeeRow) => void }) {
  return (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  <th className="px-6 py-3.5">พนักงาน</th>
                  <th className="px-6 py-3.5">ตำแหน่ง</th>
                  <th className="px-6 py-3.5">เบอร์ติดต่อ</th>
                  <th className="px-6 py-3.5">เริ่มงาน</th>
                  <th className="px-6 py-3.5 text-right">เงินเดือน</th>
                  <th className="px-6 py-3.5 text-center">สถานะ</th>
                  <th className="w-24 px-6 py-3.5"><span className="sr-only">จัดการ</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map(s => (
                  <tr key={s.id} className="transition-colors hover:bg-blue-50/40">
                    <td className="px-6 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black shrink-0 ${avatarColor(s.empId || s.name)}`}>{initialOf(s.name)}</div>
                        <div>
                          <p className="font-bold text-slate-900">{s.name}{s.nickname && <span className="text-slate-500 font-medium ml-1">({s.nickname})</span>}</p>
                          <p className="text-[11px] text-slate-400 mt-0.5">{s.empId}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-3.5">
                      <p className="text-xs font-bold text-slate-700">{ROLE_LABELS[s.role as EmpRole] || s.role}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5">{s.employeeType === 'parttime' ? 'พาร์ทไทม์' : 'ประจำ'}</p>
                    </td>
                    <td className="px-6 py-3.5 text-xs text-slate-600">{s.phone || <span className="text-slate-300">—</span>}</td>
                    <td className="px-6 py-3.5 text-slate-500 text-xs">{fmtDate(s.startDate)}</td>
                    <td className="px-6 py-3.5 text-right font-black text-slate-800">{fmtBaht(s.baseSalary)}</td>
                    <td className="px-6 py-3.5 text-center"><span className={`inline-flex text-[11px] font-bold px-3 py-1 rounded-full ${STATUS_STYLE[s.status]}`}>{STATUS_LABELS[s.status]}</span></td>
                    <td className="px-6 py-3.5"><div className="flex justify-end"><StaffRowActions onEdit={() => onEdit(s)} onDelete={() => onDelete(s)} /></div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
  );
}
