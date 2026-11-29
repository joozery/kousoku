import type { EmployeeRow } from '@/lib/employees';
import type { EmpRole } from '@/models/Employee';

export const ROLE_LABELS: Record<EmpRole, string> = {
  mechanic: 'ช่างเทคนิค',
  alignment: 'ช่างตั้งศูนย์',
  cashier: 'แคชเชียร์',
  admin_role: 'ธุรการ / บัญชี',
  manager: 'ผู้จัดการ',
};

export const STATUS_LABELS: Record<EmployeeRow['status'], string> = {
  active: 'ทำงาน',
  on_leave: 'ลาพัก',
  resigned: 'ลาออก',
};

export const STATUS_STYLE: Record<EmployeeRow['status'], string> = {
  active: 'bg-emerald-100 text-emerald-700',
  on_leave: 'bg-amber-100 text-amber-700',
  resigned: 'bg-slate-200 text-slate-500',
};

export const COMMON_BANKS = [
  'กสิกรไทย (KBANK)',
  'ไทยพาณิชย์ (SCB)',
  'กรุงเทพ (BBL)',
  'กรุงไทย (KTB)',
  'กรุงศรีอยุธยา (BAY)',
  'ทหารไทยธนชาต (TTB)',
  'ออมสิน (GSB)',
  'ธ.ก.ส. (BAAC)',
  'พร้อมเพย์ (PromptPay)',
];

export const EMPTY_FORM = {
  name: '',
  nickname: '',
  phone: '',
  idCard: '',
  role: 'ช่างเทคนิค',
  employeeType: 'fulltime' as 'fulltime' | 'parttime',
  status: 'active' as EmployeeRow['status'],
  baseSalary: 15000,
  dailyRate: 0,
  hourlyRate: 0,
  lateDeductRate:    300,
  otRate:            200,
  hasSocialSecurity: true,
  sssCustomAmount: 0,
  startDate: '',
  bankAccount: '',
  bankName: '',
  address: '',
  note: '',
};

export const TH_MONTHS = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
export const fmtDate = (iso: string) => {
  if (!iso) return '-';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '-';
  return `${d.getUTCDate()} ${TH_MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear() + 543}`;
};
export const AVATAR_COLORS = [
  'bg-emerald-100 text-emerald-700', 'bg-sky-100 text-sky-700', 'bg-violet-100 text-violet-700',
  'bg-amber-100 text-amber-700', 'bg-rose-100 text-rose-700', 'bg-teal-100 text-teal-700',
];
export const avatarColor = (key: string) => AVATAR_COLORS[[...key].reduce((a, c) => a + c.charCodeAt(0), 0) % AVATAR_COLORS.length];
// ข้ามสระนำหน้า (เ แ โ ใ ไ) เพื่อให้ได้พยัญชนะตัวแรกที่อ่านออก
export const initialOf = (name: string) => [...name.trim().replace(/^[เแโใไ]+/, '')][0] ?? '?';
export const fmtBaht = (n: number) => `฿${n.toLocaleString('th-TH')}`;

export type StaffForm = typeof EMPTY_FORM;
