import Link from 'next/link';
import { Receipt, FileText, CalendarCheck, PackagePlus, UserPlus } from 'lucide-react';
import { newDocHref } from '@/lib/doc-routes';

const ACTIONS = [
  { href: newDocHref('invoice'), label: 'สร้างใบเสร็จ', icon: Receipt, tone: 'bg-emerald-50 text-emerald-600' },
  { href: newDocHref('quote'), label: 'สร้างใบเสนอราคา', icon: FileText, tone: 'bg-purple-50 text-purple-600' },
  { href: '/admin/bookings', label: 'ดูการจอง', icon: CalendarCheck, tone: 'bg-violet-50 text-violet-600' },
  { href: '/admin/products', label: 'จัดการสินค้า', icon: PackagePlus, tone: 'bg-blue-50 text-blue-600' },
  { href: '/admin/staff', label: 'พนักงาน', icon: UserPlus, tone: 'bg-amber-50 text-amber-600' },
];

export function QuickActions() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3">
      {ACTIONS.map(a => (
        <Link key={a.href + a.label} href={a.href}
          className="group flex items-center gap-3 bg-white rounded-xl border border-slate-200/70 px-4 py-3 hover:border-green-300 hover:shadow-sm transition-all">
          <span className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${a.tone}`}><a.icon size={17} /></span>
          <span className="text-sm font-bold text-slate-700 group-hover:text-green-700 transition-colors">{a.label}</span>
        </Link>
      ))}
    </div>
  );
}
