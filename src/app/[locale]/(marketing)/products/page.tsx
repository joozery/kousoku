import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ProductsSection } from '@/components/home/sections/products-section';
import { ProductCatalog } from '@/components/home/product-catalog';
import { getProducts } from '@/lib/products';
import { productLabels } from '@/lib/product-labels';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'metadata.products' });
  return { title: t('title'), description: t('description') };
}

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const rows = await getProducts();
  const items = rows.map(r => ({ id: r.id, code: r.code ?? '', brand: r.brand, model: r.model, size: r.size ?? '', image: r.image ?? '' }));
  return (
    <>
      <ProductsSection />
      {items.length > 0 && <div className="bg-[#f8fafc]"><ProductCatalog items={items} labels={productLabels(locale)} /></div>}
    </>
  );
}
