import { Edit2, Trash2 } from 'lucide-react';

export function StaffRowActions({ onEdit, onDelete }: { onEdit: () => void; onDelete: () => void }) {
  return (
    <div className="flex items-center gap-1">
      <button onClick={onEdit} className="p-2 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors" title="แก้ไข"><Edit2 size={15} /></button>
      <button onClick={onDelete} className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors" title="ลบ"><Trash2 size={15} /></button>
    </div>
  );
}
