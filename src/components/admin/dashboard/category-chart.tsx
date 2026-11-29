'use client';

import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts';
import { Panel } from './panel';
import { CATEGORY_LABELS, PIE_COLORS, type DashboardData } from './shared';

export function CategoryChart({ categoryData }: { categoryData: DashboardData['categoryData'] }) {
  return (
    <Panel title="สัดส่วนสินค้า">
      {categoryData.length === 0 ? (
        <div className="flex items-center justify-center h-48 text-slate-400 text-sm">ยังไม่มีสินค้า</div>
      ) : (
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie data={categoryData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="count" nameKey="name">
              {categoryData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
            </Pie>
            <Legend formatter={v => CATEGORY_LABELS[v] ?? v} wrapperStyle={{ fontSize: 11 }} />
            <Tooltip formatter={(v, n) => [v, CATEGORY_LABELS[n as string] ?? n]} />
          </PieChart>
        </ResponsiveContainer>
      )}
    </Panel>
  );
}
