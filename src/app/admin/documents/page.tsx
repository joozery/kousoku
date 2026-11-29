import { getDocuments, getDocStats } from '@/lib/documents';
import { getBookingsByOrderRefs } from '@/lib/payment-settings';
import { getAllProductsAdmin } from '@/lib/products';
import { DocumentsClient } from '@/components/admin/documents-client';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'บิล / เอกสาร | Admin' };

export default async function DocumentsPage() {
  const [docs, stats, products] = await Promise.all([
    getDocuments(),
    getDocStats(),
    getAllProductsAdmin(),
  ]);

  // เอกสารที่มาจากการจอง (bookingRef) — ดึงสถานะมัดจำ/ยอดคงเหลือจริงจาก Booking มาโชว์คู่กัน (query เดียวทุกออเดอร์)
  const bookingStatusMap = await getBookingsByOrderRefs(docs.map((d) => d.bookingRef));

  return <DocumentsClient initialDocs={docs} stats={stats} bookingStatusMap={bookingStatusMap} products={products} />;
}
