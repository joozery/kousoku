import Image from 'next/image';

export function HeroSection() {
  return (
    <section className="w-full overflow-hidden">
      <Image
        src="/cover/hero-ksk.jpg"
        alt="ภาพแนะนำบริษัท KOUSOKU และกลุ่มสินค้าอุตสาหกรรม"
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
