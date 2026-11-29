'use client';

import { useState } from 'react';
import { Package } from 'lucide-react';

const TONES = [
  'bg-sky-50 text-sky-600 border-sky-100',
  'bg-emerald-50 text-emerald-600 border-emerald-100',
  'bg-amber-50 text-amber-600 border-amber-100',
  'bg-violet-50 text-violet-600 border-violet-100',
  'bg-rose-50 text-rose-600 border-rose-100',
  'bg-teal-50 text-teal-600 border-teal-100',
];
const DEFAULT_IMAGES = new Set(['', '/yang.png']);

/** รูปสินค้า — ถ้าไม่มีรูป/โหลดไม่ได้ จะแสดงไอคอนกล่องพร้อมตัวอักษรย่อ สีตามชื่อลูกค้า/ยี่ห้อ */
export function ProductThumb({ src, name, seed, className = 'w-10 h-10' }: {
  src?: string | null; name: string; seed?: string; className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const hasImage = !!src && !DEFAULT_IMAGES.has(src) && !failed;

  if (hasImage) {
    return (
      <img src={src!} alt={name} onError={() => setFailed(true)}
        className={`${className} object-contain rounded-lg border border-slate-100 bg-white shrink-0`} />
    );
  }
  const key = seed || name || '?';
  let h = 0;
  for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const initials = key.replace(/[^A-Za-z0-9ก-ฮ]/g, '').slice(0, 2).toUpperCase();
  return (
    <div title={name} className={`${className} rounded-lg border flex flex-col items-center justify-center shrink-0 leading-none ${TONES[h % TONES.length]}`}>
      <Package size={14} className="opacity-70" />
      {initials && <span className="text-[9px] font-bold mt-0.5">{initials}</span>}
    </div>
  );
}
