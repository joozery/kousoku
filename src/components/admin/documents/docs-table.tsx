'use client';

import { useState } from 'react';
import { FileText, Car, Pencil } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import type { DocRow } from '@/lib/documents';
import type { OrderBooking } from '@/lib/payment-settings';
import { TYPE_LABEL, TYPE_STYLE, fmtDate, fmtMoney, StatusBadge } from './shared';
import { DocRowActions } from './doc-row-actions';

const head = 'h-10 px-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider';

function bookingBadgeOf(d: DocRow, bs: OrderBooking | undefined): { label: string; cls: string } | null {
  if (bs) {
    if (bs.balanceStatus === 'paid') return { label: 'จ่ายครบแล้ว', cls: 'bg-emerald-50 text-emerald-600' };
    if (bs.depositStatus === 'verified') return { label: `มัดจำแล้ว ฿${bs.depositAmount.toLocaleString()}`, cls: 'bg-emerald-50 text-emerald-600' };
    if (bs.depositStatus === 'submitted') return { label: 'รอตรวจสอบมัดจำ', cls: 'bg-amber-50 text-amber-600' };
    if (bs.depositStatus === 'not_required') return null;
    return { label: 'ยังไม่มัดจำ', cls: 'bg-slate-100 text-slate-500' };
  }
  return d.source === 'booking' ? { label: 'BOOKING', cls: 'bg-indigo-50 text-indigo-500' } : null;
}

export function DocsTable({ rows, costMap, bookingStatusMap, onView, onPrint, onStatus, onDelete, onSaveCost }: {
  rows: DocRow[];
  costMap: Map<string, number>;
  bookingStatusMap: Record<string, OrderBooking>;
  onView: (d: DocRow) => void;
  onPrint: (id: string) => void;
  onStatus: (id: string, status: string) => void;
  onDelete: (id: string) => void;
  onSaveCost: (id: string, value: number) => void;
}) {
  // inline cost editing (ต้นทุนกรอกเองได้ — ราคาสินค้าเปลี่ยนได้)
  const [editingCostId, setEditingCostId] = useState<string | null>(null);
  const [costDraft, setCostDraft] = useState('');

  const commitCost = (id: string, currentCost: number) => {
    const value = parseFloat(costDraft);
    setEditingCostId(null);
    if (!Number.isFinite(value) || value === currentCost) return;
    onSaveCost(id, value);
  };

  if (rows.length === 0) {
    return (
      <div className="px-6 py-20 text-center">
        <div className="w-16 h-16 bg-slate-50 border border-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <FileText className="w-8 h-8 text-slate-300" />
        </div>
        <p className="text-slate-600 font-bold text-base mb-1">ไม่พบเอกสาร</p>
        <p className="text-slate-400 text-sm">ลองเปลี่ยนเงื่อนไขการค้นหาใหม่</p>
      </div>
    );
  }

  return (
    <Table className="min-w-[1040px]">
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className={head}>เอกสาร</TableHead>
          <TableHead className={head}>ลูกค้า</TableHead>
          <TableHead className={`${head} text-right`}>ยอดเงิน</TableHead>
          <TableHead className={`${head} text-right`}>ต้นทุน</TableHead>
          <TableHead className={`${head} text-right`}>กำไร</TableHead>
          <TableHead className={`${head} text-center`}>สถานะ</TableHead>
          <TableHead className={`${head} text-right w-[170px]`}>จัดการ</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map(d => {
          const rowCost = d.type === 'invoice'
            ? (d.costPrice != null
              ? d.costPrice
              : d.items.reduce((sum, item) => sum + (costMap.get(item.description.trim().toLowerCase()) ?? 0) * item.qty, 0))
            : null;
          const rowProfit = rowCost !== null ? d.grandTotal - rowCost : null;
          const badge = bookingBadgeOf(d, d.bookingRef ? bookingStatusMap[d.bookingRef] : undefined);
          return (
            <TableRow key={d.id} className="cursor-pointer" onClick={() => onView(d)}>
              <TableCell className="px-4 py-3 whitespace-normal">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 flex-nowrap">
                    <span className="font-mono text-[12px] text-slate-800 font-bold whitespace-nowrap">{d.docNumber}</span>
                    <Badge variant="outline" className={`rounded-md text-[10px] font-bold shrink-0 ${TYPE_STYLE[d.type] ?? 'bg-slate-100 text-slate-500'}`}>{TYPE_LABEL[d.type]}</Badge>
                  </div>
                  <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
                    {fmtDate(d.issuedAt)}
                    {badge && <span className={`text-[9px] px-1.5 rounded-sm font-bold tracking-wider ${badge.cls}`}>{badge.label}</span>}
                  </span>
                </div>
              </TableCell>
              <TableCell className="px-4 py-3 whitespace-normal">
                <p className="text-sm font-bold text-slate-800 truncate max-w-[200px]">{d.customerName}</p>
                {d.customerCar && <p className="text-[12px] text-slate-500 flex items-center gap-1.5 mt-0.5"><Car className="w-3.5 h-3.5 text-slate-400 shrink-0" /><span className="truncate max-w-[180px]">{d.customerCar}</span></p>}
              </TableCell>
              <TableCell className="px-4 py-3 text-right">
                <span className={`text-sm font-black tabular-nums ${d.grandTotal < 0 ? 'text-orange-600' : 'text-slate-800'}`}>
                  {d.grandTotal < 0 ? `-฿${fmtMoney(Math.abs(d.grandTotal))}` : `฿${fmtMoney(d.grandTotal)}`}
                </span>
              </TableCell>
              <TableCell className="px-4 py-3 text-right" onClick={e => e.stopPropagation()}>
                {rowCost === null ? <span className="text-sm text-slate-300">—</span>
                  : editingCostId === d.id ? (
                    <input
                      type="number" min={0} step="any" autoFocus
                      value={costDraft}
                      onChange={e => setCostDraft(e.target.value)}
                      onBlur={() => commitCost(d.id, rowCost)}
                      onKeyDown={e => {
                        if (e.key === 'Enter') commitCost(d.id, rowCost);
                        if (e.key === 'Escape') setEditingCostId(null);
                      }}
                      className="w-24 px-2 py-1 text-sm text-right font-semibold tabular-nums border border-green-300 rounded-lg focus:outline-none focus:border-green-500 bg-white"
                    />
                  ) : (
                    <button
                      onClick={() => { setEditingCostId(d.id); setCostDraft(rowCost > 0 ? String(rowCost) : ''); }}
                      title="คลิกเพื่อกรอกต้นทุนเอง"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold tabular-nums text-slate-500 hover:text-green-700 group/cost"
                    >
                      ฿{fmtMoney(rowCost)}
                      <Pencil size={11} className="text-slate-300 group-hover/cost:text-green-600" />
                    </button>
                  )}
              </TableCell>
              <TableCell className="px-4 py-3 text-right">
                {rowProfit === null ? <span className="text-sm text-slate-300">—</span>
                  : <span className={`text-sm font-bold tabular-nums ${rowProfit >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>฿{fmtMoney(rowProfit)}</span>}
              </TableCell>
              <TableCell className="px-4 py-3 text-center" onClick={e => e.stopPropagation()}><StatusBadge status={d.status} /></TableCell>
              <TableCell className="px-4 py-3">
                <DocRowActions
                  doc={d}
                  onView={() => onView(d)} onPrint={() => onPrint(d.id)}
                  onStatus={s => onStatus(d.id, s)} onDelete={() => onDelete(d.id)}
                />
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
