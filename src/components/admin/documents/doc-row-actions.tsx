import Link from 'next/link';
import { Eye, Pencil, Printer, MoreHorizontal, CheckCircle, Clock, FileClock, Receipt, FileMinus, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import type { DocRow } from '@/lib/documents';
import { isDocEditable } from '@/lib/doc-editable';
import { newDocHref } from '@/lib/doc-routes';

export function DocRowActions({ doc, onView, onPrint, onStatus, onDelete }: {
  doc: DocRow;
  onView: () => void; onPrint: () => void;
  onStatus: (status: string) => void; onDelete: () => void;
}) {
  const canMarkPaid = doc.type === 'invoice' && doc.status === 'unpaid';
  const canApprove = doc.type === 'quote' && doc.status === 'pending_approval';
  const isQuote = doc.type === 'quote';

  return (
    <div className="flex items-center justify-end gap-0.5" onClick={e => e.stopPropagation()}>
      <Button variant="ghost" size="icon" title="ดูรายละเอียด" aria-label="ดูรายละเอียด" onClick={onView}><Eye /></Button>
      {isDocEditable(doc.type, doc.status) && (
        <Button variant="ghost" size="icon" title="แก้ไขเอกสาร" aria-label="แก้ไขเอกสาร" nativeButton={false} render={<Link href={`/admin/documents/${doc.id}/edit`} />}><Pencil /></Button>
      )}
      <Button variant="ghost" size="icon" title="พิมพ์เอกสาร" aria-label="พิมพ์เอกสาร" onClick={onPrint}><Printer /></Button>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label="เมนูเพิ่มเติม" />}><MoreHorizontal /></DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-60">
          {canMarkPaid && <DropdownMenuItem onClick={() => onStatus('paid')}><CheckCircle className="text-emerald-600" /> รับชำระแล้ว</DropdownMenuItem>}
          {canApprove && (
            <>
              <DropdownMenuItem onClick={() => onStatus('accepted')}><CheckCircle className="text-blue-600" /> อนุมัติใบเสนอราคา</DropdownMenuItem>
              <DropdownMenuItem onClick={() => onStatus('expired')}><Clock /> หมดอายุ</DropdownMenuItem>
            </>
          )}
          {isQuote && (
            <>
              {(canMarkPaid || canApprove) && <DropdownMenuSeparator />}
              <DropdownMenuItem render={<Link href={newDocHref('billing_note', { from: doc.id })} />}><FileClock className="text-amber-600" /> สร้างใบแจ้งหนี้อ้างอิงใบนี้</DropdownMenuItem>
              <DropdownMenuItem render={<Link href={newDocHref('invoice', { from: doc.id })} />}><Receipt className="text-blue-600" /> สร้างใบเสร็จอ้างอิงใบนี้</DropdownMenuItem>
              <DropdownMenuItem render={<Link href={newDocHref('credit_note', { from: doc.id })} />}><FileMinus className="text-orange-600" /> สร้างใบลดหนี้อ้างอิงใบนี้</DropdownMenuItem>
            </>
          )}
          {(canMarkPaid || canApprove || isQuote) && <DropdownMenuSeparator />}
          <DropdownMenuItem variant="destructive" onClick={onDelete}><XCircle /> ลบเอกสารนี้</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
