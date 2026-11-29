'use client';

import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Panel } from './panel';
import { fmt, type DashboardData } from './shared';

export function CashFlowChart({ chartData }: { chartData: DashboardData['chartData'] }) {
  const empty = chartData.every(d => d.income === 0 && d.expense === 0);
  return (
    <Panel
      className="lg:col-span-2"
      title="รายรับ–รายจ่าย 6 เดือนล่าสุด"
      action={<span className="text-xs text-slate-400">เส้น = กำไร (รายรับ – รายจ่าย)</span>}
    >
      {empty ? (
        <div className="flex items-center justify-center h-48 text-slate-400 text-sm">ยังไม่มีข้อมูลรายรับ/รายจ่าย</div>
      ) : (
        <ResponsiveContainer width="100%" height={240}>
          <ComposedChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `฿${Number(v).toLocaleString()}`} />
            <Tooltip
              formatter={(v, n) => [`฿${fmt(Number(v))}`, n as string]}
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
            />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="income" name="รายรับ" fill="#16a34a" radius={[4, 4, 0, 0]} maxBarSize={28} />
            <Bar dataKey="expense" name="รายจ่าย" fill="#f87171" radius={[4, 4, 0, 0]} maxBarSize={28} />
            <Line type="monotone" dataKey="profit" name="กำไร" stroke="#2563eb" strokeWidth={2.5} dot={{ r: 3.5, fill: '#2563eb' }} />
          </ComposedChart>
        </ResponsiveContainer>
      )}
    </Panel>
  );
}
