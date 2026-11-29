import { Edit2, Trash2 } from 'lucide-react';

export function StaffRowActions({ onEdit, onDelete }: { onEdit: () => void; onDelete: () => void }) {
  return (
    <div className="flex items-center gap-1">
      <button type="button" onClick={onEdit} aria-label="แก้ไขพนักงาน" className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-blue-500" title="แก้ไข"><Edit2 size={16} /></button>
      <button type="button" onClick={onDelete} aria-label="ลบพนักงาน" className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-red-50 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-red-500" title="ลบ"><Trash2 size={16} /></button>
    </div>
  );
}
