import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PAGE_SIZE } from './shared';

export function DocPagination({ page, totalPages, total, onPage }: { page: number; totalPages: number; total: number; onPage: (p: number) => void }) {
  const from = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const to = Math.min(page * PAGE_SIZE, total);
  return (
    <div className="px-5 py-3.5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
      <p className="text-[13px] text-slate-500">
        แสดง <span className="font-bold text-slate-700">{from}–{to}</span> จาก <span className="font-bold text-slate-700">{total}</span> รายการ
      </p>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="icon" aria-label="หน้าก่อนหน้า" disabled={page <= 1} onClick={() => onPage(Math.max(1, page - 1))}><ChevronLeft /></Button>
        <span className="text-[13px] font-bold text-slate-700 px-3">หน้า {page} / {totalPages}</span>
        <Button variant="outline" size="icon" aria-label="หน้าถัดไป" disabled={page >= totalPages} onClick={() => onPage(Math.min(totalPages, page + 1))}><ChevronRight /></Button>
      </div>
    </div>
  );
}
