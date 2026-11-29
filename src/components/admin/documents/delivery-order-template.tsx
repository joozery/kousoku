import type { IDocumentSettings } from '@/models/DocumentSettings';

export type DeliveryOrderProps = {
  copyLabel?: string;
  docNumber: string;
  deliveryDate: string;
  seller: IDocumentSettings;
  customer: { code?: string; name: string; shippingAddress?: string; contactName?: string; phone?: string };
  customerPO?: string;
  productionOrder?: string;
  paymentTerms?: string;
  paymentDueDate?: string;
  salesperson?: string;
  items: { itemCode?: string; description: string; qty: number; unit?: string; unitPrice: number; lineTotal: number }[];
  hidePrices?: boolean;
  subtotal: number;
  vatRate: number;
  vatAmount: number;
  grandTotal: number;
  notes?: string[];
};

const NAVY = '#0b2878';
const LINE = '#b8c0d8';
const TINT = '#eef1f9';
const MIN_ROWS = 8;
const fmt = (n: number) => n.toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// ช่องข้อมูลมีป้ายไทย + อังกฤษ (ตามแบบฟอร์มใบส่งสินค้า)
function Field({ th, en, value, className = '' }: { th: string; en: string; value?: string; className?: string }) {
  return (
    <div className={`px-3 py-2 min-h-[16mm] ${className}`}>
      <div className="text-[12px] leading-tight text-slate-800">{th}</div>
      <div className="text-[9px] font-semibold tracking-wide text-slate-500 leading-tight">{en}</div>
      <div className="mt-1 text-[12px] font-medium text-slate-900 break-words">{value || ''}</div>
    </div>
  );
}

function Line({ label, value, w }: { label: string; value?: string; w?: string }) {
  return (
    <div className="flex items-end gap-1.5 text-[12px]" style={{ width: w }}>
      <span className="shrink-0 text-slate-800">{label}</span>
      <span className="flex-1 border-b border-slate-400 min-h-[16px] px-1 font-medium text-slate-900 break-words">{value}</span>
    </div>
  );
}

export function DeliveryOrderTemplate(p: DeliveryOrderProps) {
  const { seller, customer: c, items, hidePrices } = p;
  const filler = Math.max(0, MIN_ROWS - items.length);
  const th = 'px-2 py-2 text-center text-white border-r last:border-r-0';

  return (
    <div id="print-document" style={{ width: '210mm', minHeight: '296mm', background: 'white', padding: '8mm 10mm' }} className="text-slate-800 flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-start pb-3" style={{ borderBottom: `3px solid ${NAVY}` }}>
        <div className="flex items-center gap-3 min-w-0">
          {seller.logoUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={seller.logoUrl} alt={seller.companyName} className="h-[17mm] w-auto object-contain shrink-0" />
          )}
          <div className="min-w-0">
            <div className="text-[18px] font-black leading-tight" style={{ color: NAVY }}>{seller.companyName || 'บริษัทของคุณ'}</div>
          </div>
        </div>
        <div className="text-right pl-4 shrink-0" style={{ borderRight: '4px solid #f59e0b', paddingRight: '6px' }}>
          <div className="text-[26px] font-black leading-none" style={{ color: NAVY }}>ใบส่งสินค้า</div>
          <div className="text-[13px] font-bold tracking-wide text-slate-600 mt-1.5">DELIVERY ORDER</div>
          {p.copyLabel && <div className="text-[11px] text-slate-500 mt-0.5">{p.copyLabel}</div>}
        </div>
      </div>

      {/* Seller info */}
      <div className="grid grid-cols-[1.5fr_1fr] gap-x-8 gap-y-1.5 py-2.5">
        <Line label="ที่อยู่บริษัท" value={seller.address} />
        <Line label="เลขประจำตัวผู้เสียภาษี" value={seller.taxId} />
        <Line label="โทรศัพท์" value={seller.phone} />
        <Line label="สาขา" value={seller.branch || 'สำนักงานใหญ่'} />
      </div>

      {/* Customer + doc no */}
      <div className="grid grid-cols-[1fr_62mm] border" style={{ borderColor: LINE }}>
        <div className="px-3 py-2 border-r" style={{ borderColor: LINE }}>
          <div className="text-[14px] font-black leading-tight" style={{ color: NAVY }}>ข้อมูลลูกค้า</div>
          <div className="text-[9px] font-semibold tracking-wide text-slate-500 mb-1.5">CUSTOMER DETAILS</div>
          <div className="space-y-1.5">
            <div className="flex gap-3">
              <Line label="รหัสลูกค้า" value={c.code} w="38%" />
              <Line label="ชื่อลูกค้า / บริษัท" value={c.name} w="62%" />
            </div>
            <Line label="ที่อยู่จัดส่ง" value={c.shippingAddress} />
            <div className="flex gap-3">
              <Line label="ผู้ติดต่อ" value={c.contactName} w="50%" />
              <Line label="โทรศัพท์" value={c.phone} w="50%" />
            </div>
          </div>
        </div>
        <div className="flex flex-col">
          <Field th="เลขที่ใบส่งสินค้า" en="DELIVERY ORDER NO." value={p.docNumber} className="border-b flex-1" />
          <Field th="วันที่ส่งสินค้า" en="DELIVERY DATE" value={p.deliveryDate} className="flex-1" />
        </div>
      </div>
      <style>{`.do-sep{border-color:${LINE}}`}</style>

      {/* Reference row */}
      <div className="grid grid-cols-5 border border-t-0 mt-2.5 do-sep" style={{ borderTopWidth: 1 }}>
        {[
          ['เลขที่ใบสั่งซื้อลูกค้า', 'CUSTOMER P/O', p.customerPO],
          ['เลขที่ใบสั่งผลิต', 'PRODUCTION ORDER', p.productionOrder],
          ['เงื่อนไขการชำระเงิน', 'PAYMENT TERMS', p.paymentTerms],
          ['กำหนดชำระเงิน', 'PAYMENT DUE DATE', p.paymentDueDate],
          ['พนักงานขาย', 'SALESPERSON', p.salesperson],
        ].map(([t, e, v], i) => (
          <Field key={t} th={t as string} en={e as string} value={v as string | undefined} className={`do-sep ${i < 4 ? 'border-r' : ''}`} />
        ))}
      </div>

      {/* Items */}
      <table className="w-full mt-3 border-collapse text-[12px]" style={{ border: `1px solid ${LINE}` }}>
        <thead>
          <tr style={{ background: NAVY }} className="text-[12px] font-bold">
            <th className={th} style={{ width: '10mm', borderColor: '#3a4f95' }}>ลำดับ<div className="text-[10px] font-medium">NO.</div></th>
            <th className={th} style={{ width: '24mm', borderColor: '#3a4f95' }}>รหัสสินค้า<div className="text-[10px] font-medium">ITEM CODE</div></th>
            <th className={th} style={{ borderColor: '#3a4f95' }}>รายการสินค้า<div className="text-[10px] font-medium">DESCRIPTION</div></th>
            <th className={th} style={{ width: '16mm', borderColor: '#3a4f95' }}>จำนวน<div className="text-[10px] font-medium">QTY</div></th>
            <th className={th} style={{ width: '19mm', borderColor: '#3a4f95' }}>หน่วยนับ<div className="text-[10px] font-medium">UNIT</div></th>
            {!hidePrices && <th className={th} style={{ width: '24mm', borderColor: '#3a4f95' }}>ราคาต่อหน่วย<div className="text-[10px] font-medium">UNIT PRICE</div></th>}
            {!hidePrices && <th className={th} style={{ width: '28mm', borderColor: '#3a4f95' }}>จำนวนเงิน<div className="text-[10px] font-medium">AMOUNT</div></th>}
          </tr>
        </thead>
        <tbody>
          {items.map((it, i) => (
            <tr key={i} style={{ background: i % 2 ? '#f8f9fd' : '#fff', height: '10mm' }}>
              <td className="text-center border-r border-b do-sep">{i + 1}</td>
              <td className="px-2 border-r border-b do-sep">{it.itemCode}</td>
              <td className="px-2 py-1 border-r border-b do-sep break-words">{it.description}</td>
              <td className="px-2 text-center border-r border-b do-sep">{it.qty.toLocaleString('th-TH')}</td>
              <td className="px-2 text-center border-r border-b do-sep">{it.unit || 'ชิ้น'}</td>
              {!hidePrices && <td className="px-2 text-right border-r border-b do-sep tabular-nums">{fmt(it.unitPrice)}</td>}
              {!hidePrices && <td className="px-2 text-right border-b do-sep tabular-nums">{fmt(it.lineTotal)}</td>}
            </tr>
          ))}
          {Array.from({ length: filler }).map((_, k) => {
            const i = items.length + k;
            return (
              <tr key={`f${k}`} style={{ background: i % 2 ? '#f8f9fd' : '#fff', height: '10mm' }}>
                <td className="text-center border-r border-b do-sep text-slate-500">{i + 1}</td>
                {Array.from({ length: hidePrices ? 4 : 6 }).map((__, j, arr) => (
                  <td key={j} className={`border-b do-sep ${j < arr.length - 1 ? 'border-r' : ''}`} />
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Remarks + totals */}
      <div className="grid grid-cols-[1fr_88mm] border mt-3 do-sep">
        <div className="px-3 py-2 border-r do-sep">
          <div className="text-[13px] text-slate-800 leading-tight">หมายเหตุ</div>
          <div className="text-[9px] font-semibold tracking-wide text-slate-500 mb-1">REMARKS</div>
          {p.notes?.length ? <p className="text-[12px] whitespace-pre-wrap break-words">{p.notes.join('\n')}</p> : (
            <div className="space-y-5 mt-3"><div className="border-b border-slate-400" /><div className="border-b border-slate-400" /></div>
          )}
        </div>
        <div className="text-[12px]">
          {hidePrices ? (
            <div className="h-full flex items-center justify-center text-slate-400 text-[11px] px-3 text-center">เอกสารนี้ไม่แสดงราคา</div>
          ) : (
            <>
              <div className="grid grid-cols-2 border-b do-sep" style={{ background: TINT }}>
                <div className="px-3 py-1.5"><div>รวมก่อนภาษี</div><div className="text-[9px] font-semibold tracking-wide text-slate-500">SUBTOTAL</div></div>
                <div className="px-3 py-1.5 text-right font-semibold tabular-nums self-center">{fmt(p.grandTotal - p.vatAmount)}</div>
              </div>
              <div className="grid grid-cols-2 border-b do-sep" style={{ background: TINT }}>
                <div className="px-3 py-1.5"><div>ภาษีมูลค่าเพิ่ม {p.vatRate > 0 ? p.vatRate : '___'} %</div><div className="text-[9px] font-semibold tracking-wide text-slate-500">VAT</div></div>
                <div className="px-3 py-1.5 text-right font-semibold tabular-nums self-center">{p.vatRate > 0 ? fmt(p.vatAmount) : ''}</div>
              </div>
              <div className="grid grid-cols-2" style={{ background: NAVY, color: '#fff' }}>
                <div className="px-3 py-2"><div className="font-bold">ยอดรวมสุทธิ (บาท)</div><div className="text-[9px] font-semibold tracking-wide opacity-90">GRAND TOTAL (THB)</div></div>
                <div className="px-3 py-2 text-right text-[14px] font-black tabular-nums self-center">{fmt(p.grandTotal)}</div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Receiving check */}
      <div className="border mt-3 do-sep">
        <div className="flex items-center gap-6 px-3 py-2 text-[12px]" style={{ background: TINT }}>
          <span className="font-black text-[13px]" style={{ color: NAVY }}>ผลการตรวจรับสินค้า</span>
          <span>☐ ได้รับครบและอยู่ในสภาพเรียบร้อย</span>
          <span>☐ พบข้อแตกต่าง ระบุในหมายเหตุ</span>
        </div>
        <div className="grid grid-cols-4 border-t do-sep">
          {[
            ['ผู้รับสินค้า', 'RECEIVED BY'],
            ['ผู้ส่งสินค้า', 'DELIVERED BY'],
            ['ผู้ตรวจสอบ', 'CHECKED BY'],
            ['ผู้มีอำนาจลงนาม', 'AUTHORIZED BY'],
          ].map(([t, e], i) => (
            <div key={t} className={`px-3 pt-10 pb-3 text-center do-sep ${i < 3 ? 'border-r' : ''}`}>
              <div className="border-b border-slate-500 mx-2" />
              <div className="text-[12px] mt-1.5 text-slate-800">{t}</div>
              <div className="text-[10px] text-slate-500">{e}</div>
              <div className="text-[11px] text-slate-500 mt-0.5">วันที่ ____ / ____ / ______</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
