import Image from 'next/image';

type PagePattern = 'about' | 'products' | 'services' | 'industries' | 'news' | 'contact' | 'privacy' | 'terms';

export function MarketingPageHero({
  pattern,
  eyebrow,
  title,
  description,
  children,
}: {
  pattern: PagePattern;
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-[#E1E7F0] bg-[#F9FAFD] text-[#02204C]">
      <Image
        src={`/cover/${pattern}-hero-pattern.png`}
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none object-cover object-center opacity-60"
      />
      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-6 py-16 text-center lg:px-10 lg:py-20">
        <p className="flex items-center justify-center gap-3 text-[11px] font-bold tracking-[0.25em] text-blue-700">
          <span aria-hidden="true" className="h-px w-7 bg-blue-300" />
          {eyebrow}
          <span aria-hidden="true" className="h-px w-7 bg-blue-300" />
        </p>
        <h1 className="mt-3 text-4xl font-bold leading-tight lg:text-[46px]">{title}</h1>
        <p className="mt-4 max-w-2xl whitespace-pre-line text-base font-medium leading-relaxed text-[#555555] lg:text-lg">{description}</p>
        {children}
      </div>
    </section>
  );
}
