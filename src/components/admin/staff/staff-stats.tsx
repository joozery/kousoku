import { Users, BadgeCheck, CalendarOff, Wallet } from 'lucide-react';
import { fmtBaht } from './shared';

export function StaffStats({ total, activeCount, onLeaveCount, payroll }: { total: number; activeCount: number; onLeaveCount: number; payroll: number }) {
  return (
    <>
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm mb-6 grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-100">
        {[
          { icon: <Users size={18} />,      tone: 'bg-blue-50 text-blue-600',       label: 'พนักงานทั้งหมด',     value: String(total) },
          { icon: <BadgeCheck size={18} />, tone: 'bg-emerald-50 text-emerald-600', label: 'กำลังทำงาน',         value: String(activeCount) },
          { icon: <CalendarOff size={18} />, tone: 'bg-amber-50 text-amber-600',    label: 'ลาพัก',              value: String(onLeaveCount) },
          { icon: <Wallet size={18} />,     tone: 'bg-violet-50 text-violet-600',   label: 'ค่าแรงรวมต่อเดือน', value: fmtBaht(payroll) },
        ].map((st, i) => (
          <div key={i} className="flex items-center gap-3 p-4 md:p-5">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${st.tone}`}>{st.icon}</div>
            <div className="min-w-0">
              <p className="text-xl font-black text-slate-900 leading-tight truncate">{st.value}</p>
              <p className="text-xs text-slate-500 mt-0.5">{st.label}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
