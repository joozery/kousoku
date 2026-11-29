'use client';

import { CookieSettingsButton } from '@/components/home/cookie-consent';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import {
  MapPin,
  Phone,
  Mail,
  ArrowUp,
  ArrowUpRight,
  ChevronRight,
  Copy,
  Check,
  Clock,
} from 'lucide-react';
import { NAV_ITEMS, CONTACT_INFO } from '@/lib/home-content';
import { FacebookIcon, LineIcon, YoutubeIcon } from '@/components/home/brand-icons';

const SOCIALS = [
  { label: 'Facebook', icon: FacebookIcon, hover: 'hover:text-[#1877F2]' },
  { label: 'LINE', icon: LineIcon, hover: 'hover:text-[#06C755]' },
  { label: 'YouTube', icon: YoutubeIcon, hover: 'hover:text-[#FF0000]' },
];

export function SiteFooter() {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');
  const [copied, setCopied] = useState(false);

  const handleCopyLine = () => {
    navigator.clipboard.writeText(CONTACT_INFO.lineId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="relative overflow-hidden bg-[#F9FAFD] text-[#555555] text-xs"
    >
      {/* ── Main Footer Body (Mobile Optimized Grid) ── */}
      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 py-8 sm:py-10 lg:py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-10">
        {/* ── Col 1: Brand & Slogan (Mobile: full width, Desktop: 4 cols) ── */}
        <div className="sm:col-span-2 lg:col-span-4 flex flex-col justify-between space-y-4">
          <div>
            <Link
              href="/"
              className="inline-flex items-center hover:opacity-85 transition-opacity"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo/logokosoku.png"
                alt="KOUSOKU (THAILAND) CO., LTD."
                className="h-16 sm:h-20 w-auto object-contain mix-blend-multiply"
              />
            </Link>

            <p className="mt-3 text-sm sm:text-base font-bold text-[#02204C] leading-snug">
              {t('taglinePrefix')}
              <span className="text-[#02204C]">{t('taglineHighlight')}</span>
            </p>
            <p className="mt-1 text-[10px] sm:text-[10.5px] font-semibold tracking-wider text-[#555555] uppercase">
              {t('taglineSub')}
            </p>

            <div className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] text-[#555555]">
              <Clock size={12} className="text-[#02204C] shrink-0" />
              <span>{t('hours')}</span>
            </div>
          </div>

          <div>
            <p className="text-[10px] font-bold tracking-widest text-[#02204C] uppercase mb-2">
              {t('followUs')}
            </p>
            <div className="flex items-center gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className={`grid h-8 w-8 place-items-center text-[#02204C] transition-all duration-200 active:scale-95 ${s.hover}`}
                >
                  <s.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ── Col 2: Navigation Menu (Mobile: 1 col, Desktop: 2 cols) ── */}
        <div className="col-span-1 lg:col-span-2">
          <div className="flex items-center gap-1.5 mb-2.5 sm:mb-3">
            <span className="h-3 w-1 bg-[#02204C]" />
            <p className="text-[11px] font-bold tracking-widest text-[#02204C] uppercase">{t('mainMenu')}</p>
          </div>
          <ul className="space-y-1.5 sm:space-y-1.5">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group inline-flex items-center gap-1 py-0.5 text-[12px] sm:text-[12.5px] text-[#555555] hover:text-[#02204C] transition-colors"
                >
                  <ChevronRight
                    size={12}
                    className="-ml-0.5 opacity-60 text-[#02204C] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
                  />
                  <span>{tNav(item.key)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Col 3: Contact Info (Mobile: 1 col, Desktop: 3 cols) ── */}
        <div className="col-span-1 lg:col-span-3">
          <div className="flex items-center gap-1.5 mb-2.5 sm:mb-3">
            <span className="h-3 w-1 bg-[#02204C]" />
            <p className="text-[11px] font-bold tracking-widest text-[#02204C] uppercase">{t('contactHeading')}</p>
          </div>
          <ul className="space-y-2.5 sm:space-y-3">
            <li className="flex items-start gap-2.5">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-white text-[#02204C] border border-[#E1E7F0] mt-0.5">
                <MapPin size={13} />
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] font-semibold text-[#02204C]">{t('addressLabel')}</span>
                <span className="block text-[11.5px] sm:text-[12px] text-[#555555] leading-snug">
                  {CONTACT_INFO.address}
                </span>
              </span>
            </li>

            <li className="flex items-start gap-2.5">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-white text-[#02204C] border border-[#E1E7F0]">
                <Phone size={13} />
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] font-semibold text-[#02204C]">{t('phoneLabel')}</span>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="block text-[11.5px] sm:text-[12px] text-[#555555] hover:text-[#02204C] font-medium transition-colors"
                >
                  {CONTACT_INFO.phone}
                </a>
              </span>
            </li>

            <li className="flex items-start gap-2.5">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-white text-[#02204C] border border-[#E1E7F0]">
                <Mail size={13} />
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] font-semibold text-[#02204C]">{t('emailLabel')}</span>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="block text-[11.5px] sm:text-[12px] text-[#555555] hover:text-[#02204C] transition-colors"
                >
                  {CONTACT_INFO.email}
                </a>
              </span>
            </li>
          </ul>
        </div>

        {/* ── Col 4: LINE Smart Card (Mobile: full width, Desktop: 3 cols) ── */}
        <div className="sm:col-span-2 lg:col-span-3">
          <div className="rounded-lg bg-white p-3.5 sm:p-4 border border-[#E1E7F0] shadow-sm">
            <p className="text-[11px] font-bold tracking-wider text-[#02204C] uppercase mb-2">
              {t('lineHeading')}
            </p>

            <p className="text-[11px] sm:text-[11.5px] text-[#555555] leading-snug">
              {t('lineDesc')}
            </p>

            <div className="mt-3 flex items-center gap-3">
              {/* QR Image */}
              <div className="shrink-0 rounded-md bg-white p-1 shadow-sm border border-[#E1E7F0]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/line-qr.png"
                  alt="LINE Official QR Code"
                  className="h-14 w-14 sm:h-16 sm:w-16 object-contain"
                />
              </div>

              {/* Button & Copy ID */}
              <div className="min-w-0 flex-1 space-y-2">
                <button
                  type="button"
                  onClick={handleCopyLine}
                  className="inline-flex items-center gap-1 rounded bg-[#F9FAFD] hover:bg-[#EDF2FA] active:bg-[#E3EAF5] px-2 py-1 text-[10.5px] text-[#555555] border border-[#E1E7F0] transition-colors"
                  title={t('copyLineId')}
                >
                  {copied ? (
                    <>
                      <Check size={10} className="text-emerald-400" />
                      <span className="text-emerald-700">{t('copied')}</span>
                    </>
                  ) : (
                    <>
                      <Copy size={10} className="text-[#02204C]" />
                      <span>{CONTACT_INFO.lineId}</span>
                    </>
                  )}
                </button>

                <a
                  href={CONTACT_INFO.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-md bg-[#06C755] hover:bg-[#05b54d] active:scale-95 px-3 py-1.5 text-[11.5px] font-bold text-white shadow-sm transition-transform"
                >
                  <LineIcon />
                  <span>{t('addFriend')}</span>
                  <ArrowUpRight size={11} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Sub-Footer / Copyright Bar (Mobile Responsive) ── */}
      <div className="relative border-t border-[#E1E7F0] bg-[#F9FAFD]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10.5px] sm:text-[11px] text-[#02204C]">
          <p className="text-center sm:text-left">
            {t('copyright')}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            <CookieSettingsButton className="hover:underline" />
            <span aria-hidden className="h-2.5 w-px bg-[#02204C]/20" />
            <Link href="/privacy" className="hover:underline py-1">
              {t('privacy')}
            </Link>
            <span aria-hidden className="h-2.5 w-px bg-[#02204C]/20" />
            <Link href="/terms" className="hover:underline py-1">
              {t('terms')}
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label={t('backToTop')}
              className="ml-1 grid h-7 w-7 place-items-center rounded-md bg-[#02204C] text-white hover:bg-[#123A73] active:scale-90 transition-all shadow-sm"
              title={t('backToTop')}
            >
              <ArrowUp size={13} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
