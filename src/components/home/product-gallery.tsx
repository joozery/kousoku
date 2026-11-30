'use client';

import { useState } from 'react';
import { Package } from 'lucide-react';

export function ProductGallery({ images, name, noImage }: { images: string[]; name: string; noImage: string }) {
  const [active, setActive] = useState(0);
  const [broken, setBroken] = useState<Record<string, boolean>>({});
  const list = images.filter(Boolean);
  const current = list[active];
  const ok = current && !broken[current];

  return (
    <div>
      <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-white">
        {ok ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={current} alt={name} onError={() => setBroken(b => ({ ...b, [current]: true }))} className="h-full w-full object-contain p-4" />
        ) : (
          <div className="flex flex-col items-center gap-2 text-slate-300"><Package size={64} strokeWidth={1.2} /><span className="text-sm">{noImage}</span></div>
        )}
      </div>
      {list.length > 1 && (
        <div className="mt-3 grid grid-cols-5 gap-2">
          {list.map((src, i) => (
            <button key={src + i} type="button" onClick={() => setActive(i)} aria-label={`${name} ${i + 1}`}
              className={`aspect-square overflow-hidden rounded-md border bg-white p-1 ${i === active ? 'border-blue-600 ring-2 ring-blue-200' : 'border-slate-200 hover:border-blue-300'}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className="h-full w-full object-contain" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
