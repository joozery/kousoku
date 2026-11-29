import { Users } from 'lucide-react';

export function StaffEmpty({ isEmpty }: { isEmpty: boolean }) {
  return (
    <div className="px-6 py-20 text-center">
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50">
        <Users size={26} className="text-blue-500" />
      </div>
      <p className="font-bold text-slate-800">{isEmpty ? 'ยังไม่มีรายชื่อพนักงานในระบบ' : 'ไม่พบข้อมูลที่ค้นหา'}</p>
      <p className="mt-1 text-sm text-slate-500">{isEmpty ? 'คลิก "เพิ่มพนักงานใหม่" เพื่อเริ่มต้น' : 'ลองเปลี่ยนคำค้นหาหรือตัวกรอง'}</p>
    </div>
  );
}
