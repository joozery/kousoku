import { AlertTriangle } from 'lucide-react';
import { Panel } from './panel';
import { CATEGORY_LABELS, type DashboardData } from './shared';

export function LowStockCard({ lowStock }: { lowStock: DashboardData['lowStock'] }) {
  return (
    <Panel
      title={<><AlertTriangle size={16} className="text-amber-500" />สินค้าใกล้หมด</>}
      action={{ href: '/admin/products', label: 'จัดการ →' }}
    >
      {lowStock.length === 0 ? (
        <div className="text-center py-10 text-slate-400 text-sm">✅ สินค้าทุกรายการมีเพียงพอ</div>
      ) : (
        <div className="space-y-3">
          {lowStock.map(p => (
            <div key={p.id} className="flex items-center gap-3">
              <div className={`w-2 h-2 rounded-full shrink-0 ${p.stock === 0 ? 'bg-red-500' : 'bg-amber-400'}`} />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-slate-700 truncate">{p.name}</p>
                <p className="text-[10px] text-slate-400">{CATEGORY_LABELS[p.category] ?? p.category}</p>
              </div>
              <span className={`text-xs font-black shrink-0 ${p.stock === 0 ? 'text-red-500' : 'text-amber-500'}`}>
                {p.stock === 0 ? 'หมด' : `${p.stock} ชิ้น`}
              </span>
            </div>
          ))}
        </div>
      )}
    </Panel>
  );
}
