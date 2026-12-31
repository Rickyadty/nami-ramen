'use client';

import Image from 'next/image';
import { HankoSeal } from '@/components/ui/HankoSeal';
import { BRAND, LOCATION, NAV_ITEMS } from '@/data/menu';
import { scrollToSectionId } from '@/lib/format';
import type { SectionId } from '@/types/ramen';

export function FooterSection({ onNavigateStart }: { onNavigateStart: () => void }) {
  const exploreLinks = NAV_ITEMS.filter((item) => item.id !== 'home');

  const handleNav = (id: SectionId) => {
    onNavigateStart();
    scrollToSectionId(id);
  };

  return (
    <footer className="relative overflow-hidden bg-washi pt-12 md:pt-16">
      {/* Text columns positioned cleanly inside the open cream sky */}
      <div className="relative z-10 mx-auto max-w-[1280px] px-7 md:px-20 pb-10 md:pb-8">
        <div className="grid grid-cols-2 gap-y-10 gap-x-6 md:grid-cols-12 md:gap-8">
          {/* Brand block */}
          <div className="col-span-2 md:col-span-6">
            <button
              type="button"
              id="home-foot"
              aria-label="Back to Nami home"
              onClick={() => handleNav('home')}
              className="group text-left cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <HankoSeal className="w-7 h-7 text-[16px]" />
                <span className="text-[11px] md:text-[12px] font-bold tracking-[0.14em] text-ink-soft uppercase">
                  {BRAND.footerEyebrow}
                </span>
              </div>
              <p className="mt-2 font-serif italic font-black text-[48px] md:text-[58px] leading-[0.98] tracking-tight text-ink group-hover:text-vermilion transition-colors">
                {BRAND.name}
              </p>
              <p className="mt-2 text-[14px] md:text-[15px] font-medium text-ink-soft">
                {BRAND.footerTagline}
              </p>
            </button>
          </div>

          {/* EXPLORE column */}
          <div className="col-span-1 md:col-span-3">
            <h2 className="text-[11px] md:text-[12px] font-extrabold tracking-[0.14em] text-vermilion uppercase">
              EXPLORE
            </h2>
            <ul className="mt-3 space-y-1">
              {exploreLinks.map((item, i) => (
                <li key={item.id}>
                  <button
                    type="button"
                    id={`foot${i}`}
                    onClick={() => handleNav(item.id)}
                    className="py-1.5 text-[15.5px] md:text-[17px] font-bold text-ink hover:text-vermilion transition-colors cursor-pointer"
                  >
                    {item.footerLabel}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* FIND US column */}
          <div className="col-span-1 md:col-span-3">
            <h2 className="text-[11px] md:text-[12px] font-extrabold tracking-[0.14em] text-vermilion uppercase">
              FIND US
            </h2>
            <div className="mt-3 space-y-2.5 text-[14px] md:text-[15.5px] font-semibold text-ink">
              <p>{LOCATION.address}</p>
              <p>{LOCATION.openLabel}</p>
              <p className="tabular-nums">{LOCATION.hoursRange}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Great Wave & vermilion sun banner blended seamlessly into cream sky */}
      <div className="relative w-full aspect-[16/7] md:aspect-[16/5.4] -mt-4 md:-mt-10 select-none pointer-events-none">
        <Image
          src="/images/decorations/footer-waves.webp"
          alt=""
          fill
          loading="eager"
          sizes="100vw"
          className="object-cover object-bottom"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[48%] bg-gradient-to-b from-[#f8ebce] via-[#f8ebce]/75 to-transparent"
        />
      </div>
    </footer>
  );
}
