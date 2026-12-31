'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Clock, MapPin } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { HankoSeal } from '@/components/ui/HankoSeal';
import { BRAND, LOCATION } from '@/data/menu';

gsap.registerPlugin(ScrollTrigger);

export function VisitSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stallParallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (stallParallaxRef.current) {
          gsap.fromTo(
            stallParallaxRef.current,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section
      id="visit"
      ref={sectionRef}
      className="relative grid grid-cols-1 md:grid-cols-12 overflow-hidden bg-ink"
    >
      {/* Left / Top: Deep indigo panel with seigaiha waves */}
      <div className="relative md:col-span-5 bg-ink flex flex-col justify-center items-center md:items-start text-center md:text-left px-8 md:px-14 lg:px-20 py-14 md:py-24 overflow-hidden">
        {/* Bottom seigaiha gradient overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-seigaiha-navy"
          style={{
            maskImage: 'linear-gradient(to bottom, transparent 0%, black 75%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 75%)',
          }}
        />

        <div className="relative z-10 flex flex-col items-center md:items-start">
          <div className="flex items-center gap-3">
            <HankoSeal className="w-7 h-7 md:w-[30px] md:h-[30px] text-[15px]" />
            <span className="text-[12px] md:text-[13px] font-bold tracking-[0.14em] text-paper/90 uppercase">
              {BRAND.visitEyebrow}
            </span>
          </div>

          <h2 className="mt-6 font-serif font-black text-[46px] md:text-[62px] leading-[0.98] tracking-[-0.02em] text-paper">
            Pull up
            <span className="block italic font-extrabold text-gold">a seat.</span>
          </h2>

          <ul className="mt-7 space-y-3 text-[15px] md:text-[17px] font-semibold text-paper">
            <li className="flex items-center justify-center md:justify-start gap-2.5">
              <MapPin className="w-5 h-5 text-gold shrink-0" strokeWidth={1.9} aria-hidden="true" />
              <span>{LOCATION.address}</span>
            </li>
            <li className="flex items-center justify-center md:justify-start gap-2.5">
              <Clock className="w-5 h-5 text-gold shrink-0" strokeWidth={1.9} aria-hidden="true" />
              <span>{LOCATION.hoursShort}</span>
            </li>
          </ul>

          <a
            id="map"
            href={LOCATION.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Get directions to ${LOCATION.address}`}
            className="mt-9 inline-flex items-center justify-center h-[50px] md:h-[53px] min-w-[196px] md:min-w-[202px] px-7 bg-vermilion text-paper text-[15px] md:text-[16px] font-bold hover:bg-vermilion-dark transition-colors"
          >
            Get directions
          </a>
        </div>

        {/* Organic vertical torn-paper edge divider (desktop) */}
        <svg
          viewBox="0 0 28 700"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="hidden md:block absolute right-[-1px] top-0 h-full w-6 z-20 pointer-events-none drop-shadow-[2px_0_6px_rgba(0,0,0,0.28)]"
        >
          <path
            d="M28,0 L28,700 L14,700 L9,662 L18,622 L11,578 L20,536 L8,494 L16,456 L10,418 L21,378 L9,336 L17,298 L8,256 L19,214 L10,170 L18,128 L7,86 L15,44 L10,0 Z"
            fill="#f8ebce"
          />
        </svg>

        {/* Subtle cream divider bar (mobile) */}
        <div aria-hidden="true" className="md:hidden absolute inset-x-0 bottom-0 h-1 bg-paper z-20" />
      </div>

      {/* Right / Bottom: Ukiyo-e night ramen yatai stall illustration */}
      <div className="relative md:col-span-7 min-h-[420px] md:min-h-[680px] overflow-hidden bg-[#0a162e]">
        <div ref={stallParallaxRef} className="absolute inset-0 -top-8 -bottom-8">
          <Image
            src="/images/decorations/yatai-stall.webp"
            alt="Illustrated Tokyo ramen yatai stall at night with glowing red lantern reading ramen"
            fill
            loading="eager"
            sizes="(max-width: 768px) 100vw, 58vw"
            className="object-cover object-[50%_55%]"
          />
        </div>
      </div>
    </section>
  );
}
