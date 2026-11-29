import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { FileText, CalendarDays, Clock, Mail, Phone, Building2, Package, Hash, ChevronLeft, ChevronRight, Inbox } from 'lucide-react';
import { COOKIE_NAME, verifySessionToken } from '@/lib/auth';
import connectDB from '@/lib/mongodb';
import QuoteRequest from '@/models/QuoteRequest';

export const dynamic = 'force-dynamic';

const PAGE_SIZE = 20;
const LOCALE_LABEL: Record<string, string> = { th: 'ไทย', en: 'EN', ja: '日本語' };
const fmtDateTime = new Intl.DateTimeFormat('th-TH', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Bangkok' });

function initialOf(name: string) {
  const t = (name || '?').trim().replace(/^[เแโใไ]+/, '');
  return (t[0] || name?.[0] || '?').toUpperCase();
}

export default async function QuoteRequestsPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const token = (await cookies()).get(COOKIE_NAME)?.value;
  if (!token || !await verifySessionToken(token)) redirect('/admin/login');
  const params = await searchParams;
  const requestedPage = Math.max(1, Math.min(10000, Number.parseInt(params.page || '1', 10) || 1));
  await connectDB();

  const now = new Date();
  const bkk = new Date(now.getTime() + 7 * 3600_000);
  const dayStart = new Date(Date.UTC(bkk.getUTCFullYear(), bkk.getUTCMonth(), bkk.getUTCDate()) - 7 * 3600_000);
  const monthStart = new Date(Date.UTC(bkk.getUTCFullYear(), bkk.getUTCMonth(), 1) - 7 * 3600_000);

  const [total, todayCount, monthCount] = await Promise.all([
    QuoteRequest.countDocuments(),
    QuoteRequest.countDocuments({ createdAt: { $gte: dayStart } }),
    QuoteRequest.countDocuments({ createdAt: { $gte: monthStart } }),
  ]);
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(requestedPage, pages);
  const requests = await QuoteRequest.find().sort({ createdAt: -1 }).skip((page - 1) * PAGE_SIZE).limit(PAGE_SIZE).lean();

  const stats = [
    { icon: <FileText size={18} />, tone: 'bg-blue-50 text-blue-600', label: 'คำขอทั้งหมด', value: total },
    { icon: <CalendarDays size={18} />, tone: 'bg-emerald-50 text-emerald-600', label: 'เดือนนี้', value: monthCount },
    { icon: <Clock size={18} />, tone: 'bg-amber-50 text-amber-600', label: 'วันนี้', value: todayCount },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-black text-slate-900">คำขอใบเสนอราคา</h1>
        <p className="text-sm text-slate-500 mt-1">คำขอที่ลูกค้าส่งมาจากหน้าเว็บไซต์ เรียงจากใหม่ไปเก่า</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm mb-6 grid grid-cols-3 divide-x divide-slate-100">
        {stats.map(st => (
          <div key={st.label} className="flex items-center gap-3 p-4 md:p-5">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${st.tone}`}>{st.icon}</div>
            <div className="min-w-0">
              <p className="text-xl font-black text-slate-900 leading-tight">{st.value.toLocaleString('en-US')}</p>
              <p className="text-xs text-slate-500 mt-0.5">{st.label}</p>
            </div>
          </div>
        ))}
      </div>

      {requests.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 py-16 text-center">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3"><Inbox size={22} /></div>
          <p className="font-bold text-slate-700">ยังไม่มีคำขอใบเสนอราคา</p>
          <p className="text-sm text-slate-400 mt-1">เมื่อลูกค้ากรอกฟอร์มบนเว็บไซต์ รายการจะแสดงที่นี่</p>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {requests.map(item => (
            <article key={item.requestId} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col">
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-full bg-green-50 text-green-700 font-black flex items-center justify-center shrink-0">{initialOf(item.name)}</div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="font-bold text-slate-900 truncate">{item.name}</h2>
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-500">{LOCALE_LABEL[item.locale] ?? item.locale}</span>
                  </div>
                  {item.company && <p className="text-sm text-slate-500 flex items-center gap-1 mt-0.5"><Building2 size={13} className="shrink-0" /><span className="truncate">{item.company}</span></p>}
                </div>
                <p className="text-xs text-slate-400 whitespace-nowrap">{fmtDateTime.format(item.createdAt)}</p>
              </div>

              <div className="mt-4 rounded-xl bg-slate-50 p-3.5 text-sm space-y-3 flex-1">
                <div>
                  <p className="text-xs font-semibold text-slate-500 flex items-center gap-1"><Package size={13} />สินค้า / สเปค</p>
                  <p className="mt-1 text-slate-800 whitespace-pre-wrap break-words">{item.products}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500">จำนวน / หน่วย</p>
                  <p className="mt-1 text-slate-800 font-semibold">{item.quantity}</p>
                </div>
                {item.details && (
                  <div>
                    <p className="text-xs font-semibold text-slate-500">รายละเอียดเพิ่มเติม</p>
                    <p className="mt-1 text-slate-700 whitespace-pre-wrap break-words">{item.details}</p>
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <a href={`mailto:${item.email}`} className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-slate-200 text-sm text-slate-700 hover:bg-slate-50 max-w-full">
                  <Mail size={14} className="shrink-0" /><span className="truncate">{item.email}</span>
                </a>
                <a href={`tel:${item.phone.replace(/[^+\d]/g, '')}`} className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-green-600 text-white text-sm font-semibold hover:bg-green-700">
                  <Phone size={14} />{item.phone}
                </a>
                <span className="ml-auto text-[11px] text-slate-400 inline-flex items-center gap-1 break-all"><Hash size={11} />{item.requestId}</span>
              </div>
            </article>
          ))}
        </div>
      )}

      {pages > 1 && (
        <nav aria-label="หน้ารายการคำขอ" className="mt-6 flex items-center justify-center gap-3 text-sm">
          {page > 1 ? (
            <Link href={`/admin/quote-requests?page=${page - 1}`} className="inline-flex items-center gap-1 h-9 px-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50"><ChevronLeft size={15} />ก่อนหน้า</Link>
          ) : <span className="h-9 w-[88px]" />}
          <span className="text-slate-500">หน้า {page} / {pages}</span>
          {page < pages ? (
            <Link href={`/admin/quote-requests?page=${page + 1}`} className="inline-flex items-center gap-1 h-9 px-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50">ถัดไป<ChevronRight size={15} /></Link>
          ) : <span className="h-9 w-[88px]" />}
        </nav>
      )}
    </div>
  );
}
