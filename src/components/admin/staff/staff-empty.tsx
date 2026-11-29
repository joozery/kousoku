import { Users } from 'lucide-react';

export function StaffEmpty({ isEmpty }: { isEmpty: boolean }) {
  return (
    <div className="py-24 text-center">
      <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3">
        <Users size={24} className="text-slate-300" />
      </div>
      <p className="text-slate-500 font-medium">{isEmpty ? 'ยังไม่มีรายชื่อพนักงานในระบบ' : 'ไม่พบข้อมูลที่ค้นหา'}</p>
      <p className="text-xs text-slate-400 mt-1">{isEmpty ? 'คลิก "เพิ่มพนักงานใหม่" เพื่อเริ่มต้น' : 'ลองเปลี่ยนคำค้นหาหรือตัวกรอง'}</p>
    </div>
  );
}
