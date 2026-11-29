'use client';

import { useState, useEffect, useTransition, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Plus, Download, Settings } from 'lucide-react';
import type { DocRow, DocStats, PaymentMethod } from '@/lib/documents';
import type { OrderBooking } from '@/lib/payment-settings';
import type { ProductRow } from '@/lib/products';
import { updateDocStatus, deleteDocument, recordPartialPayment, updateDocCost } from '@/app/actions/documents';
import { Button } from '@/components/ui/button';

import { TYPE_LABEL, STATUS_LABEL, fmtMoney, PAGE_SIZE } from './documents/shared';
import { DocStatsStrip } from './documents/doc-stats';
import { DocToolbar } from './documents/doc-toolbar';
import { DocsTable } from './documents/docs-table';
import { DocPagination } from './documents/doc-pagination';

// ── ViewModal ─────────────────────────────────────────────────────────────────
import { ViewModal } from './documents/ViewModal';

// ── ImportResultToast ─────────────────────────────────────────────────────────

import { Toast } from './documents/Toast';
import { newDocHref } from '@/lib/doc-routes';
// ── Main ──────────────────────────────────────────────────────────────────────

export function DocumentsClient({
  initialDocs,
  stats,
  bookingStatusMap,
  products,
}: {
  initialDocs: DocRow[];
  stats:       DocStats;
  bookingStatusMap: Record<string, OrderBooking>;
  products: ProductRow[];
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  // description → costPrice lookup (key = "${brand} ${model} ${size}".toLowerCase())
  const costMap = useMemo(() => {
    const m = new Map<string, number>();
    for (const p of products) {
      const key = `${p.brand} ${p.model} ${p.size}`.trim().toLowerCase();
      if (key && p.costPrice > 0) m.set(key, p.costPrice);
    }
    return m;
  }, [products]);

  const [docs, setDocs] = useState(initialDocs);
  useEffect(() => { setDocs(initialDocs); }, [initialDocs]);

  // filters
  const [search,     setSearch]     = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [statFilter, setStatFilter] = useState('');
  const [vatFilter,  setVatFilter]  = useState(''); // '' = ทั้งหมด | 'vat' = มี VAT | 'novat' = ไม่มี VAT
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo,   setDateTo]   = useState('');
  const [page,       setPage]       = useState(1);

  // modals
  const [viewDoc, setViewDoc] = useState<DocRow | null>(null);
  const [toast,   setToast]   = useState<{ msg: string; ok: boolean } | null>(null);

  const showToast = (msg: string, ok = true) => {
    setToast({ msg, ok });
    setTimeout(() => setToast(null), 4000);
  };

  // filtered & paginated
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    // ค้นทะเบียนรถแบบไม่สนช่องว่าง/ขีด — พิมพ์ 'ญข929' ต้องเจอ 'ญข 929' ที่บันทึกไว้
    const qCompact = q.replace(/[\s-]+/g, '');
    const fromTime = dateFrom ? new Date(`${dateFrom}T00:00:00`).getTime() : null;
    const toTime   = dateTo   ? new Date(`${dateTo}T23:59:59.999`).getTime() : null;
    return docs.filter(d => {
      const issuedTime = new Date(d.issuedAt).getTime();
      const matchSearch = !q
        || d.docNumber.toLowerCase().includes(q)
        || d.customerName.toLowerCase().includes(q)
        || d.customerPhone.includes(q)
        || d.customerCar.toLowerCase().includes(q)
        || (!!qCompact && d.customerCar.toLowerCase().replace(/[\s-]+/g, '').includes(qCompact))
        || d.grandTotal.toString().includes(q)
        || fmtMoney(d.grandTotal).includes(q);
      const matchVat = !vatFilter
        || (vatFilter === 'vat' && d.vatAmount > 0)
        || (vatFilter === 'novat' && !(d.vatAmount > 0));
      return matchSearch && matchVat &&
        (!typeFilter || d.type === typeFilter) &&
        (!statFilter || d.status === statFilter) &&
        (!fromTime || issuedTime >= fromTime) &&
        (!toTime || issuedTime <= toTime);
    });
  }, [docs, search, typeFilter, statFilter, vatFilter, dateFrom, dateTo]);

  const typeCounts = useMemo(() => {
    const c: Record<string, number> = { '': docs.length };
    for (const d of docs) c[d.type] = (c[d.type] ?? 0) + 1;
    return c;
  }, [docs]);

  const totalPages  = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated   = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // สรุปต้นทุน + กำไรจาก docs ที่กรองอยู่ (เฉพาะ invoice/ใบเสร็จ)
  const costProfitSummary = useMemo(() => {
    let totalCost = 0;
    let totalRevenue = 0;
    for (const doc of filtered) {
      if (doc.type !== 'invoice') continue;
      totalRevenue += doc.grandTotal;
      if (doc.costPrice != null) {
        totalCost += doc.costPrice;
      } else {
        for (const item of doc.items) {
          totalCost += (costMap.get(item.description.trim().toLowerCase()) ?? 0) * item.qty;
        }
      }
    }
    return { totalCost, totalRevenue, profit: totalRevenue - totalCost };
  }, [filtered, costMap]);

  const handleDirectPrint = (id: string) => {
    const existing = document.getElementById('print-iframe');
    if (existing) existing.remove();

    showToast('กำลังเตรียมพิมพ์เอกสาร...');
    const iframe = document.createElement('iframe');
    iframe.id = 'print-iframe';
    iframe.className = 'fixed bottom-0 right-0 w-0 h-0 border-0';
    iframe.src = `/admin/documents/${id}/print`;
    
    iframe.onload = () => {
      setTimeout(() => {
        iframe.contentWindow?.print();
      }, 800);
    };
    document.body.appendChild(iframe);
  };

  const handleStatusChange = (id: string, status: string) => {
    startTransition(async () => {
      const res = await updateDocStatus(id, status);
      if (res.error) {
        showToast(res.error, false);
        return;
      }
      setDocs(prev => prev.map(d => d.id === id ? { ...d, status } : d));
      if (viewDoc?.id === id) setViewDoc(prev => prev ? { ...prev, status } : prev);
      router.refresh();
      showToast(STATUS_LABEL[status] ? `อัปเดตสถานะเป็น "${STATUS_LABEL[status]}"` : 'อัปเดตสำเร็จ');

      // อนุมัติใบเสนอราคาแล้ว — เปิดพิมพ์ทันที
      const willAutoPrint = status === 'accepted' && docs.find(d => d.id === id)?.type === 'quote';
      if (willAutoPrint) {
        handleDirectPrint(id);
      }
    });
  };

  const handleDelete = (id: string) => {
    if (!window.confirm('ต้องการลบเอกสารนี้?')) return;
    startTransition(async () => {
      const res = await deleteDocument(id);
      if (res.error) { showToast(res.error, false); return; }
      setDocs(prev => prev.filter(d => d.id !== id));
      if (viewDoc?.id === id) setViewDoc(null);
      router.refresh();
      showToast('ลบเอกสารแล้ว');
    });
  };

  const saveCost = (id: string, value: number) => {
    if (!Number.isFinite(value) || value < 0) return;
    startTransition(async () => {
      const res = await updateDocCost(id, value);
      if (!res.success) { showToast(res.error ?? 'บันทึกต้นทุนไม่สำเร็จ', false); return; }
      setDocs(prev => prev.map(d => d.id === id ? { ...d, costPrice: value } : d));
      if (viewDoc?.id === id) setViewDoc(prev => prev ? { ...prev, costPrice: value } : prev);
      router.refresh();
      showToast('บันทึกต้นทุนแล้ว');
    });
  };

  const handleRecordPayment = (billingNoteId: string, amount: number, method: PaymentMethod, note: string) => {
    startTransition(async () => {
      const res = await recordPartialPayment(billingNoteId, amount, method, note);
      if (!res.success) { showToast(res.error ?? 'บันทึกไม่สำเร็จ', false); return; }
      if (viewDoc?.id === billingNoteId) {
        setViewDoc(prev => prev ? { ...prev, status: res.billingStatus ?? prev.status } : prev);
      }
      router.refresh();
      showToast(
        res.billingStatus === 'paid'
          ? `ชำระครบแล้ว — ออกใบเสร็จ ${res.invoiceDocNumber} ให้อัตโนมัติ`
          : 'บันทึกรับชำระสำเร็จ'
      );
    });
  };

  const handleExportExcel = async () => {
    try {
      showToast('กำลังเตรียมไฟล์ Excel...');
      const xlsx = await import('xlsx');
      const exportData = filtered.map(d => ({
        'เลขเอกสาร': d.docNumber,
        'วันที่': new Date(d.issuedAt).toLocaleDateString('th-TH'),
        'ประเภท': TYPE_LABEL[d.type] || d.type,
        'ลูกค้า': d.customerName,
        'เบอร์โทร': d.customerPhone,
        'ป้ายทะเบียน': d.customerCar,
        'ยอดรวม': d.grandTotal,
        'สถานะ': STATUS_LABEL[d.status] || d.status,
      }));
      const ws = xlsx.utils.json_to_sheet(exportData);
      const wb = xlsx.utils.book_new();
      xlsx.utils.book_append_sheet(wb, ws, "Documents");
      xlsx.writeFile(wb, `documents_${new Date().toISOString().slice(0, 10)}.xlsx`);
    } catch (err) {
      console.error(err);
      showToast('ไม่สามารถส่งออกไฟล์ได้', false);
    }
  };

  const resetPage = <T,>(set: (v: T) => void) => (v: T) => { set(v); setPage(1); };

  return (
    <div className="w-full space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">บิล / เอกสาร</h1>
          <p className="text-sm text-slate-500 mt-1">จัดการใบเสร็จ ใบเสนอราคา ใบแจ้งหนี้ และใบลดหนี้ · ทั้งหมด {docs.length} ฉบับ</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" title="ตั้งค่าเอกสาร / รายการบริการ" aria-label="ตั้งค่าเอกสาร" className="size-10 rounded-xl" nativeButton={false} render={<Link href="/admin/documents/settings" />}><Settings /></Button>
          <Button variant="outline" onClick={handleExportExcel} className="h-10 rounded-xl px-4 font-bold text-slate-600"><Download /> ส่งออก Excel</Button>
          <Button className="h-10 rounded-xl px-5 font-bold bg-green-600 text-white hover:bg-green-700" nativeButton={false} render={<Link href={newDocHref('invoice')} />}><Plus /> สร้างเอกสารใหม่</Button>
        </div>
      </div>

      <DocStatsStrip
        stats={stats}
        summary={costProfitSummary}
        filteredInvoiceCount={filtered.filter(d => d.type === 'invoice').length}
        hasDateFilter={!!(dateFrom || dateTo)}
      />

      {/* รายการเอกสาร */}
      <div className="bg-white rounded-2xl border border-slate-200/70 shadow-sm">
        <DocToolbar
          typeCounts={typeCounts}
          typeFilter={typeFilter} onType={resetPage(setTypeFilter)}
          search={search} onSearch={resetPage(setSearch)}
          dateFrom={dateFrom} dateTo={dateTo} onDateFrom={resetPage(setDateFrom)} onDateTo={resetPage(setDateTo)}
          statFilter={statFilter} onStatus={resetPage(setStatFilter)}
          vatFilter={vatFilter} onVat={resetPage(setVatFilter)}
        />
        <DocsTable
          rows={paginated}
          costMap={costMap}
          bookingStatusMap={bookingStatusMap}
          onView={setViewDoc}
          onPrint={handleDirectPrint}
          onStatus={handleStatusChange}
          onDelete={handleDelete}
          onSaveCost={(id, value) => saveCost(id, value)}
        />
        <DocPagination page={page} totalPages={totalPages} total={filtered.length} onPage={setPage} />
      </div>

      {/* View Modal */}
      {viewDoc && (
        <ViewModal
          doc={viewDoc}
          onClose={() => setViewDoc(null)}
          onStatusChange={handleStatusChange}
          isPending={isPending}
          allDocs={docs}
          onRecordPayment={handleRecordPayment}
          recordPaymentPending={isPending}
          onPrint={handleDirectPrint}
          bookingStatusMap={bookingStatusMap}
          costMap={costMap}
          onSaveCost={saveCost}
        />
      )}

      {/* Toast */}
      {toast && <Toast msg={toast.msg} ok={toast.ok} onClose={() => setToast(null)} />}
    </div>
  );
}
