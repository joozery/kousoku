import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { ChevronRight, Phone, FileText, ArrowLeft, ShieldCheck, Package } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { getProductById, getProducts } from '@/lib/products';
import { productLabels } from '@/lib/product-labels';
import { ProductGallery } from '@/components/home/product-gallery';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ locale: string; id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = await getProductById(id);
  if (!p || !p.published) return {};
  return { title: p.model, description: p.description || `${p.brand} ${p.model} ${p.size}`.trim() };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const L = productLabels(locale);
  const p = await getProductById(id);
  if (!p || !p.published) notFound();

  const images = [p.image && p.image !== '/yang.png' ? p.image : '', ...(p.images ?? [])].filter(Boolean);
  const related = (await getProducts({ category: p.category })).filter(r => r.id !== p.id).slice(0, 4);

  const specs: [string, string][] = ([
    [L.code, p.code], [L.brand, p.brand], [L.size, p.size], [L.type, p.type], [L.unit, p.unit], [L.warranty, p.warranty], [L.note, p.note],
  ] as [string, string][]).filter(([, v]) => v);

  return (
    <main className="bg-[#f8fafc] text-[#102452]">
      <div className="border-b border-slate-200 bg-white">
        <nav aria-label="breadcrumb" className="mx-auto flex max-w-7xl flex-wrap items-center gap-1.5 px-6 py-3 text-xs text-slate-500 lg:px-10">
          <Link href="/" className="hover:text-blue-700">{L.home}</Link><ChevronRight size={13} />
          <Link href="/products" className="hover:text-blue-700">{L.products}</Link><ChevronRight size={13} />
          <span className="font-semibold text-[#102452]">{p.model}</span>
        </nav>
      </div>

      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12 lg:px-10 lg:py-12">
        <ProductGallery images={images} name={p.model} noImage={L.noImage} />

        <div>
          <p className="text-xs font-bold tracking-[0.18em] text-blue-600">{p.brand}</p>
          <h1 className="mt-2 text-2xl font-bold leading-snug lg:text-[32px]">{p.model}</h1>
          {p.code && <p className="mt-2 font-mono text-sm text-slate-500">{L.code}: <span className="font-semibold text-slate-700">{p.code}</span></p>}
          {p.size && <p className="mt-1 text-sm text-slate-600">{p.size}</p>}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${p.stock > 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}><Package size={13} />{p.stock > 0 ? L.inStock : L.outOfStock}</span>
            {p.warranty && <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700"><ShieldCheck size={13} />{p.warranty}</span>}
          </div>

          <div className="mt-6 rounded-lg border border-blue-100 bg-blue-50/60 p-5">
            <p className="font-bold">{L.needHelp}</p>
            <p className="mt-1 text-sm text-[#405980]">{L.needHelpSub}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-blue-700 px-6 text-sm font-semibold text-white hover:bg-blue-800"><FileText size={16} />{L.quote}</Link>
              <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-blue-300 bg-white px-6 text-sm font-semibold text-blue-700 hover:bg-blue-50"><Phone size={16} />{L.call}</Link>
            </div>
          </div>

          {specs.length > 0 && (
            <div className="mt-6">
              <h2 className="text-base font-bold">{L.specs}</h2>
              <dl className="mt-3 overflow-hidden rounded-lg border border-slate-200 bg-white text-sm">
                {specs.map(([k, v], i) => (
                  <div key={k} className={`grid grid-cols-[140px_1fr] gap-3 px-4 py-2.5 ${i % 2 ? 'bg-slate-50/70' : ''}`}>
                    <dt className="font-medium text-slate-500">{k}</dt><dd className="break-words font-semibold text-slate-800">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-10 lg:px-10">
        <div className="rounded-lg border border-slate-200 bg-white p-6 lg:p-8">
          <h2 className="border-b-2 border-blue-600 pb-2 text-lg font-bold inline-block">{L.details}</h2>
          <p className="mt-4 whitespace-pre-line text-sm leading-7 text-slate-700">{p.description?.trim() || L.noDesc}</p>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 pb-14 lg:px-10">
          <h2 className="text-xl font-bold">{L.related}</h2>
          <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {related.map(r => (
              <Link key={r.id} href={`/products/${r.id}`} className="group overflow-hidden rounded-lg border border-slate-200/70 bg-white shadow-[0_3px_10px_rgba(15,45,85,0.06)] hover:shadow-md">
                <div className="flex aspect-square items-center justify-center bg-slate-50">
                  {r.image && r.image !== '/yang.png'
                    // eslint-disable-next-line @next/next/no-img-element
                    ? <img src={r.image} alt={r.model} className="h-full w-full object-contain p-4" />
                    : <Package size={40} strokeWidth={1.2} className="text-slate-300" />}
                </div>
                <div className="p-3"><h3 className="line-clamp-2 text-sm font-bold group-hover:text-blue-700">{r.model}</h3>{r.size && <p className="mt-1 truncate text-xs text-slate-500">{r.size}</p>}</div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="mx-auto max-w-7xl px-6 pb-14 lg:px-10">
        <Link href="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900"><ArrowLeft size={15} />{L.back}</Link>
      </div>
    </main>
  );
}
