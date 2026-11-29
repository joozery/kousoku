export interface DashboardData {
  summary: {
    isRange: boolean;
    rangeDays: number;
    rangeRevenue: number;
    rangeBills: number;
    revenueTrend: string | null;
    billTrend: number | null;
    monthRevenue: number;
    pendingBookings: number;
    rangeBookings: number;
    totalProducts: number;
    totalStock: number;
    totalIncomeMonth: number;
    totalExpenseMonth: number;
    profitMonth: number;
    unpaidDocs: { count: number; amount: number; overdueCount: number };
  };
  recentDocs: {
    id: string;
    docNumber: string;
    type: string;
    customerName: string;
    grandTotal: number;
    status: string;
    activityAt: string;
  }[];
  lowStock: {
    id: string;
    name: string;
    stock: number;
    category: string;
  }[];
  chartData: { month: string; income: number; expense: number; profit: number }[];
  categoryData: { name: string; count: number; stock: number }[];
}

export const PIE_COLORS = ['#16a34a', '#2563eb', '#d97706', '#7c3aed', '#0891b2'];

export const CATEGORY_LABELS: Record<string, string> = {
  touring: 'สินค้าทั่วไป',
  sport: 'สินค้าสมรรถนะสูง',
  eco: 'สินค้าประหยัดพลังงาน',
  suv: 'สินค้าอเนกประสงค์',
  allseason: 'สินค้าใช้งานทุกฤดู',
};

export function fmt(n: number) {
  return n.toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function fmtInt(n: number) {
  return n.toLocaleString('th-TH', { maximumFractionDigits: 0 });
}

// จัดรูปแบบวันที่เอง (เวลาไทย UTC+7) — ไม่ใช้ toLocaleDateString เพราะผลต่างกันระหว่าง server/เบราว์เซอร์ → hydration error
const TH_MONTHS_SHORT = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
const TH_MONTHS_FULL = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];

function thParts(input: string | Date, dateOnly = false) {
  const d = typeof input === 'string' ? new Date(input) : input;
  const t = new Date(d.getTime() + (dateOnly ? 0 : 7 * 3600_000));
  return { day: t.getUTCDate(), month: t.getUTCMonth(), year: t.getUTCFullYear() + 543 };
}

/** วันที่จากช่อง YYYY-MM-DD (ไม่ขยับเขตเวลา) */
export function fmtThDay(ymd: string, full: boolean, withYear = true) {
  const p = thParts(ymd, true);
  return `${p.day} ${(full ? TH_MONTHS_FULL : TH_MONTHS_SHORT)[p.month]}${withYear ? ` ${p.year}` : ''}`;
}

/** วันที่ของ timestamp แบบสั้น เช่น 05 ก.ย. */
export function fmtThShort(iso: string) {
  const p = thParts(iso);
  return `${String(p.day).padStart(2, '0')} ${TH_MONTHS_SHORT[p.month]}`;
}

/** วันนี้ (เวลาไทย) เป็น YYYY-MM-DD */
export function todayThYmd() {
  return new Date(Date.now() + 7 * 3600_000).toISOString().slice(0, 10);
}

export type RangePreset = 'today' | '7d' | 'month' | 'custom';

export const PRESET_LABEL: Record<RangePreset, string> = {
  today: 'วันนี้',
  '7d': '7 วันล่าสุด',
  month: 'เดือนนี้',
  custom: 'กำหนดเอง',
};

/** ช่วงวันที่ (YYYY-MM-DD, เวลาไทย) ของแต่ละ preset — '' หมายถึงให้ API ใช้ค่าเริ่มต้น (วันนี้) */
export function rangeForPreset(preset: Exclude<RangePreset, 'custom'>): { from: string; to: string } {
  const today = todayThYmd();
  if (preset === 'today') return { from: '', to: '' };
  if (preset === '7d') {
    const d = new Date(`${today}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() - 6);
    return { from: d.toISOString().slice(0, 10), to: today };
  }
  return { from: `${today.slice(0, 8)}01`, to: today };
}
