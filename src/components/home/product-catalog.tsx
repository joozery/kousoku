'use client';

import { useMemo, useState } from 'react';
import { Package, Search, ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { ProductLabels } from '@/lib/product-labels';

export type CatalogItem = { id: string; code: string; brand: string; model: string; size: string; image: string };

export function ProductCatalog({ items, labels }: { items: CatalogItem[]; labels: ProductLabels }) {
  const [q, setQ] = useState('');
  const filtered = useMemo(() => {
    const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) return items;
    return items.filter(p => { const hay = `${p.code} ${p.brand} ${p.model} ${p.size}`.toLowerCase(); return tokens.every(t => hay.includes(t)); });
  }, [items, q]);

  return (
    <section id="catalog" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-12 lg:px-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="flex items-center gap-2 text-[10px] font-bold tracking-[0.22em] text-blue-500">{labels.catalogEyebrow}<span aria-hidden="true" className="h-px w-12 bg-blue-200" /></p>
          <h2 className="mt-2 text-2xl font-bold text-[#102452] lg:text-[30px]">{labels.catalogTitle}</h2>
          <p className="mt-1 text-sm text-[#7585a2]">{labels.results.replace('{n}', String(filtered.length))}</p>
        </div>
        <label className="flex w-full max-w-sm items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 shadow-sm sm:w-auto sm:min-w-[320px]">
          <Search size={17} className="text-slate-400" aria-hidden="true" />
          <input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder={labels.searchPlaceholder} aria-label={labels.searchPlaceholder} className="min-w-0 flex-1 text-sm outline-none placeholder:text-slate-400" />
        </label>
      </div>

      {filtered.length === 0 ? (
        <p role="status" className="mt-8 rounded-xl border border-blue-100 bg-white p-8 text-center text-slate-600">{labels.empty}</p>
      ) : (
        <div className="mt-7 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
          {filtered.map(p => {
            const hasImg = p.image && p.image !== '/yang.png';
            return (
              <Link key={p.id} href={`/products/${p.id}`} className="group overflow-hidden rounded-lg border border-slate-200/70 bg-white shadow-[0_3px_10px_rgba(15,45,85,0.06)] transition-shadow hover:shadow-md">
                <div className="flex aspect-square items-center justify-center bg-slate-50">
                  {hasImg
                    // eslint-disable-next-line @next/next/no-img-element
                    ? <img src={p.image} alt={p.model} className="h-full w-full object-contain p-4 transition-transform duration-300 motion-safe:group-hover:scale-105" />
                    : <Package size={48} strokeWidth={1.2} className="text-slate-300" aria-hidden="true" />}
                </div>
                <div className="p-4">
                  {p.code && <p className="font-mono text-[11px] font-semibold text-blue-600">{p.code}</p>}
                  <h3 className="mt-1 line-clamp-2 min-h-10 text-sm font-bold leading-snug text-[#102452] group-hover:text-blue-700">{p.model}</h3>
                  <p className="mt-1 truncate text-xs text-[#7585a2]">{[p.brand, p.size].filter(Boolean).join(' · ')}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">{labels.viewDetail}<ArrowRight size={13} /></span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}
