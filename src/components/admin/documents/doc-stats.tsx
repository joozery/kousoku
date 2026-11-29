import { FileText, AlertCircle, Clock, FileClock, Wallet, TrendingUp, Receipt } from 'lucide-react';
import type { DocStats } from '@/lib/documents';
import { fmtMoney } from './shared';

export interface CostProfitSummary { totalCost: number; totalRevenue: number; profit: number }

function Kpi({ icon, tone, label, hint, value, unit }: {
  icon: React.ReactNode; tone: string; label: string; hint?: string; value: string; unit?: string;
}) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/70 p-4 flex flex-col gap-3">
      <div className="flex items-center gap-2.5">
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${tone}`}>{icon}</div>
        <div className="min-w-0">
          <p className="text-[13px] font-bold text-slate-700 leading-tight" title={label}>{label}</p>
          {hint && <p className="text-[11px] text-slate-400 truncate" title={hint}>{hint}</p>}
        </div>
      </div>
      <p className="text-2xl font-black text-slate-900 tabular-nums tracking-tight">
        {value}{unit && <span className="text-[13px] font-bold text-slate-400 ml-1.5">{unit}</span>}
      </p>
    </div>
  );
}

export function DocStatsStrip({ stats, summary, filteredInvoiceCount, hasDateFilter }: {
  stats: DocStats; summary: CostProfitSummary; filteredInvoiceCount: number; hasDateFilter: boolean;
}) {
  const margin = summary.totalRevenue > 0 ? `${((summary.profit / summary.totalRevenue) * 100).toFixed(1)}% margin` : 'ยังไม่มีข้อมูล';
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <Kpi icon={<Receipt size={16} />} tone="bg-emerald-50 text-emerald-600" label="ใบเสร็จเดือนนี้" hint={`${stats.invoiceCountMonth} ใบ`} value={`฿${fmtMoney(stats.invoiceTotalMonth)}`} />
        <Kpi icon={<AlertCircle size={16} />} tone="bg-red-50 text-red-600" label="บิลค้างชำระ" hint="ทั้งหมด" value={String(stats.unpaidCount)} unit="บิล" />
        <Kpi icon={<Clock size={16} />} tone="bg-amber-50 text-amber-600" label="ใบเสนอราคา" hint="รอดำเนินการ" value={String(stats.pendingQuoteCount)} unit="ใบ" />
        <Kpi icon={<FileClock size={16} />} tone="bg-purple-50 text-purple-600" label="แจ้งหนี้ค้างชำระ" hint={`฿${fmtMoney(stats.billingOutstandingTotal)}`} value={String(stats.billingOutstandingCount)} unit="บิล" />
        <Kpi icon={<Wallet size={16} />} tone="bg-teal-50 text-teal-600" label="รายรับเดือนนี้" value={`฿${fmtMoney(stats.totalIncomeMonth)}`} />
        <Kpi icon={<TrendingUp size={16} />} tone="bg-rose-50 text-rose-600" label="รายจ่ายเดือนนี้" value={`฿${fmtMoney(stats.totalExpenseMonth)}`} />
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/70 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
        <div className="p-5">
          <p className="text-xs font-bold text-slate-400 mb-1 flex items-center gap-1.5"><FileText size={13} /> ยอดขายรวม (ใบเสร็จ)</p>
          <p className="text-2xl font-black text-slate-800 tabular-nums">฿{fmtMoney(summary.totalRevenue)}</p>
          <p className="text-[11px] text-slate-400 mt-1">{filteredInvoiceCount} ใบ {hasDateFilter ? '(ตามช่วงที่เลือก)' : '(ตามที่กรอง)'}</p>
        </div>
        <div className="p-5">
          <p className="text-xs font-bold text-slate-400 mb-1">ต้นทุนรวม</p>
          <p className="text-2xl font-black text-orange-600 tabular-nums">฿{fmtMoney(summary.totalCost)}</p>
          <p className="text-[11px] text-slate-400 mt-1">จากต้นทุนที่กรอกเอง หรือ costPrice ของสินค้า</p>
        </div>
        <div className="p-5">
          <p className="text-xs font-bold text-slate-400 mb-1">กำไรรวม</p>
          <p className={`text-2xl font-black tabular-nums ${summary.profit >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>฿{fmtMoney(summary.profit)}</p>
          <p className="text-[11px] text-slate-400 mt-1">{margin}</p>
        </div>
      </div>
    </div>
  );
}
