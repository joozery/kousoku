import { Search } from 'lucide-react';
import { DatePicker } from '@/components/ui/date-picker';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TYPE_LABEL } from './shared';

const ALL = '__all__';

const TYPE_TABS: { key: string; label: string }[] = [
  { key: '', label: 'ทั้งหมด' },
  ...(['invoice', 'quote', 'billing_note', 'payment_note', 'credit_note', 'booking_note', 'delivery_note'] as const).map(k => ({ key: k, label: TYPE_LABEL[k] })),
];

const STATUS_ITEMS = [
  { value: ALL, label: 'ทุกสถานะ' },
  { value: 'paid', label: 'ชำระแล้ว' },
  { value: 'unpaid', label: 'ค้างชำระ' },
  { value: 'partial', label: 'ชำระบางส่วน' },
  { value: 'pending_approval', label: 'รอตอบรับ' },
  { value: 'accepted', label: 'อนุมัติแล้ว' },
  { value: 'cancelled', label: 'ยกเลิก' },
  { value: 'reserved', label: 'จองแล้ว' },
  { value: 'deposit_paid', label: 'รับมัดจำแล้ว' },
];

const VAT_ITEMS = [
  { value: ALL, label: 'VAT: ทั้งหมด' },
  { value: 'vat', label: 'มี VAT' },
  { value: 'novat', label: 'ไม่มี VAT' },
];

const pickerCls = 'h-10 px-3 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 focus:outline-none focus:border-green-400 bg-white';
const triggerCls = 'rounded-xl border-slate-200 bg-white data-[size=default]:h-10 px-3 text-sm font-medium';

export function DocToolbar({
  typeCounts, typeFilter, onType,
  search, onSearch, dateFrom, dateTo, onDateFrom, onDateTo,
  statFilter, onStatus, vatFilter, onVat,
}: {
  typeCounts: Record<string, number>;
  typeFilter: string; onType: (v: string) => void;
  search: string; onSearch: (v: string) => void;
  dateFrom: string; dateTo: string; onDateFrom: (v: string) => void; onDateTo: (v: string) => void;
  statFilter: string; onStatus: (v: string) => void;
  vatFilter: string; onVat: (v: string) => void;
}) {
  return (
    <div className="p-4 sm:p-5 border-b border-slate-100 space-y-4">
      <div className="flex gap-1 p-1 bg-slate-100 rounded-xl w-full overflow-x-auto">
        {TYPE_TABS.map(t => {
          const active = typeFilter === t.key;
          return (
            <button key={t.key || 'all'} onClick={() => onType(t.key)}
              className={`h-8 px-3.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors flex items-center gap-1.5 ${active ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>
              {t.label}
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${active ? 'bg-green-100 text-green-700' : 'bg-slate-200/70 text-slate-500'}`}>{typeCounts[t.key] ?? 0}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col lg:flex-row gap-3">
        <div className="relative flex-1 lg:min-w-[280px]">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text" value={search} onChange={e => onSearch(e.target.value)}
            placeholder="ค้นหาเลขที่เอกสาร, ชื่อลูกค้า, ทะเบียนรถ, เบอร์โทร, ยอดเงิน..."
            className="w-full h-10 pl-10 pr-4 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-400"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <DatePicker value={dateFrom} max={dateTo || undefined} onChange={e => onDateFrom(e.target.value)} className={pickerCls} />
          <span className="text-slate-400 text-sm">–</span>
          <DatePicker value={dateTo} min={dateFrom || undefined} onChange={e => onDateTo(e.target.value)} className={pickerCls} />
          <Select items={STATUS_ITEMS} value={statFilter || ALL} onValueChange={v => onStatus(!v || v === ALL ? '' : v)}>
            <SelectTrigger className={`${triggerCls} w-36`}><SelectValue /></SelectTrigger>
            <SelectContent>{STATUS_ITEMS.map(s => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}</SelectContent>
          </Select>
          <Select items={VAT_ITEMS} value={vatFilter || ALL} onValueChange={v => onVat(!v || v === ALL ? '' : v)}>
            <SelectTrigger className={`${triggerCls} w-36`}><SelectValue /></SelectTrigger>
            <SelectContent>{VAT_ITEMS.map(s => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}</SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
