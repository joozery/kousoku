import { Users, BadgeCheck, CalendarOff, Wallet } from 'lucide-react';
import { fmtBaht } from './shared';

export function StaffStats({ total, activeCount, onLeaveCount, payroll }: { total: number; activeCount: number; onLeaveCount: number; payroll: number }) {
  const stats = [
    { icon: Users, tone: 'bg-blue-50 text-blue-700', label: 'พนักงานทั้งหมด', value: String(total), detail: 'รายชื่อในระบบ' },
    { icon: BadgeCheck, tone: 'bg-emerald-50 text-emerald-700', label: 'กำลังทำงาน', value: String(activeCount), detail: 'สถานะปัจจุบัน' },
    { icon: CalendarOff, tone: 'bg-amber-50 text-amber-700', label: 'ลาพัก', value: String(onLeaveCount), detail: 'พักงานชั่วคราว' },
    { icon: Wallet, tone: 'bg-violet-50 text-violet-700', label: 'ค่าแรงรวมต่อเดือน', value: fmtBaht(payroll), detail: 'ไม่รวมผู้ลาออก' },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map(st => (
        <div key={st.label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <p className="text-xs font-semibold text-slate-500">{st.label}</p>
            <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${st.tone}`}><st.icon size={18} /></div>
          </div>
          <p className="mt-3 truncate text-2xl font-black tracking-tight text-slate-900">{st.value}</p>
          <p className="mt-1 text-xs text-slate-400">{st.detail}</p>
        </div>
      ))}
    </div>
  );
}
