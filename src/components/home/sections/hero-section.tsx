import Image from 'next/image';

export function HeroSection() {
  return (
    <section className="w-full overflow-hidden">
      <Image
        src="/cover/hero-ksk-branded.png"
        alt="โรงงานและรถส่งสินค้าของ KSK พร้อมกลุ่มสินค้าอุตสาหกรรมและโลโก้แบรนด์คู่ค้า"
        width={1774}
        height={887}
        sizes="100vw"
        loading="eager"
        fetchPriority="high"
        className="block h-auto w-full"
      />
    </section>
  );
}
