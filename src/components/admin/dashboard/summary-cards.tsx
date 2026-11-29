import { DollarSign, TrendingUp, FileText, Package, CalendarCheck, AlertTriangle, PiggyBank, FileWarning } from 'lucide-react';
import { fmt, fmtInt, type DashboardData } from './shared';

interface CardDef {
  title: string; value: string; trend: string;
  trendUp: boolean; isNeutral: boolean;
  icon: React.ReactNode; iconClass: string; iconBg: string;
}

const trendColor = (c: CardDef, up: string, down: string) => (c.isNeutral ? 'text-slate-400' : c.trendUp ? up : down);

export function SummaryCards({ summary }: { summary: DashboardData['summary'] }) {
  const financeCards: CardDef[] = [
    {
      title: 'ยอดขายเดือนนี้', value: `฿${fmt(summary.monthRevenue)}`, trend: 'ยอดสะสมเดือนปัจจุบัน',
      trendUp: true, isNeutral: true, icon: <TrendingUp size={18} />, iconClass: 'text-emerald-600', iconBg: 'bg-emerald-50',
    },
    {
      title: 'รายรับเดือนนี้', value: `฿${fmt(summary.totalIncomeMonth)}`, trend: 'รวมทุกช่องทาง',
      trendUp: true, isNeutral: true, icon: <DollarSign size={18} />, iconClass: 'text-teal-600', iconBg: 'bg-teal-50',
    },
    {
      title: 'รายจ่ายเดือนนี้', value: `฿${fmt(summary.totalExpenseMonth)}`, trend: 'ค่าสินค้าและจิปาถะ',
      trendUp: false, isNeutral: true, icon: <AlertTriangle size={18} />, iconClass: 'text-rose-600', iconBg: 'bg-rose-50',
    },
    {
      title: 'กำไรเดือนนี้',
      value: `${summary.profitMonth < 0 ? '-' : ''}฿${fmt(Math.abs(summary.profitMonth))}`,
      trend: 'รายรับ – รายจ่าย',
      trendUp: summary.profitMonth >= 0, isNeutral: false, icon: <PiggyBank size={18} />,
      iconClass: summary.profitMonth >= 0 ? 'text-emerald-600' : 'text-rose-600',
      iconBg: summary.profitMonth >= 0 ? 'bg-emerald-50' : 'bg-rose-50',
    },
  ];

  const opsCards: CardDef[] = [
    {
      title: summary.isRange ? 'ยอดขายช่วงที่เลือก' : 'ยอดขายวันนี้',
      value: `฿${fmt(summary.rangeRevenue)}`,
      trend: summary.isRange
        ? `รวม ${summary.rangeDays} วัน · ${summary.rangeBills} บิล`
        : summary.revenueTrend
          ? `${Number(summary.revenueTrend) >= 0 ? '▲' : '▼'} ${Math.abs(Number(summary.revenueTrend))}% จากเมื่อวาน`
          : 'ยังไม่มียอดเมื่อวาน',
      trendUp: summary.isRange ? false : Number(summary.revenueTrend ?? 0) >= 0,
      isNeutral: summary.isRange,
      icon: <DollarSign size={18} />, iconClass: 'text-indigo-600', iconBg: 'bg-indigo-50',
    },
    {
      title: summary.isRange ? 'บิลขายช่วงที่เลือก' : 'บิลขายวันนี้',
      value: `${summary.rangeBills} บิล`,
      trend: summary.isRange || summary.billTrend === null
        ? 'ในช่วงที่เลือก'
        : `${summary.billTrend >= 0 ? '▲' : '▼'} ${Math.abs(summary.billTrend)} บิล จากเมื่อวาน`,
      trendUp: summary.isRange ? false : (summary.billTrend ?? 0) >= 0,
      isNeutral: summary.isRange,
      icon: <FileText size={18} />, iconClass: 'text-blue-600', iconBg: 'bg-blue-50',
    },
    {
      title: 'เอกสารค้างชำระ',
      value: `${summary.unpaidDocs.count} ฉบับ`,
      trend: summary.unpaidDocs.count === 0
        ? 'ไม่มียอดค้าง'
        : `฿${fmt(summary.unpaidDocs.amount)}${summary.unpaidDocs.overdueCount > 0 ? ` · เกินกำหนด ${summary.unpaidDocs.overdueCount}` : ''}`,
      trendUp: false, isNeutral: summary.unpaidDocs.count === 0,
      icon: <FileWarning size={18} />, iconClass: 'text-red-600', iconBg: 'bg-red-50',
    },
    {
      title: 'การจองรออนุมัติ',
      value: `${summary.pendingBookings} รายการ`,
      trend: summary.isRange ? `จองใหม่ในช่วงที่เลือก ${summary.rangeBookings} ราย` : `จองใหม่วันนี้ ${summary.rangeBookings} ราย`,
      trendUp: false, isNeutral: true,
      icon: <CalendarCheck size={18} />, iconClass: 'text-violet-600', iconBg: 'bg-violet-50',
    },
    {
      title: 'สินค้าทั้งหมด',
      value: `${fmtInt(summary.totalProducts)} SKU`,
      trend: `คงคลัง ${fmtInt(summary.totalStock)} ชิ้น`,
      trendUp: true, isNeutral: true,
      icon: <Package size={18} />, iconClass: 'text-slate-600', iconBg: 'bg-slate-100',
    },
  ];

  return (
    <>
      {/* การเงินเดือนนี้ — กรอบเดียว แบ่งคอลัมน์ */}
      <div className="bg-white rounded-2xl border border-slate-200/70 grid grid-cols-2 xl:grid-cols-4 divide-slate-100 [&>*:nth-child(odd)]:border-r xl:[&>*]:border-r xl:[&>*:last-child]:border-r-0 [&>*:nth-child(-n+2)]:border-b xl:[&>*]:border-b-0">
        {financeCards.map(card => (
          <div key={card.title} className="p-5">
            <div className="flex items-center gap-2.5 mb-3">
              <div className={`${card.iconBg} ${card.iconClass} w-8 h-8 rounded-lg flex items-center justify-center`}>{card.icon}</div>
              <p className="text-[13px] text-slate-500 font-bold">{card.title}</p>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight tracking-tight tabular-nums">{card.value}</div>
            <div className={`text-xs font-semibold mt-1.5 ${trendColor(card, 'text-emerald-600', 'text-rose-500')}`}>{card.trend}</div>
          </div>
        ))}
      </div>

      {/* งานประจำวัน */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
        {opsCards.map(card => (
          <div key={card.title} className="bg-white rounded-2xl border border-slate-200/70 p-4">
            <div className="flex items-center gap-2.5 mb-2.5">
              <div className={`${card.iconBg} ${card.iconClass} w-8 h-8 rounded-lg flex items-center justify-center shrink-0`}>{card.icon}</div>
              <p className="text-[12px] text-slate-500 font-bold leading-tight">{card.title}</p>
            </div>
            <div className="text-xl font-black text-slate-900 leading-tight tabular-nums">{card.value}</div>
            <div className={`text-[11px] font-semibold mt-1 ${trendColor(card, 'text-emerald-600', 'text-red-500')}`}>{card.trend}</div>
          </div>
        ))}
      </div>
    </>
  );
}
