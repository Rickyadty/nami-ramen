'use client';

import gsap from 'gsap';
import { useEffect, useRef } from 'react';

function KoiFishSvg({ idSuffix, color }: { idSuffix: string; color: string }) {
  return (
    <svg viewBox="0 0 110 56" className="w-full h-full overflow-visible" aria-hidden="true">
      <defs>
        <clipPath id={`koi-body-${idSuffix}`}>
          <path d="M92,28 C82,14 58,12 38,19 C26,23 18,27 14,28 C18,29 26,33 38,37 C58,44 82,42 92,28 Z" />
        </clipPath>
      </defs>
      {/* Shadow */}
      <ellipse cx="52" cy="36" rx="34" ry="11" fill="rgba(5,14,34,0.32)" />
      {/* Tail fin */}
      <path d="M22,28 Q8,14 0,12 Q10,28 0,44 Q8,42 22,28 Z" fill="rgba(248,240,224,0.78)" />
      {/* Pectoral fins */}
      <ellipse cx="64" cy="14" rx="13" ry="6" transform="rotate(-32 64 14)" fill="rgba(248,240,224,0.72)" />
      <ellipse cx="64" cy="42" rx="13" ry="6" transform="rotate(32 64 42)" fill="rgba(248,240,224,0.72)" />
      {/* Body */}
      <path
        d="M92,28 C82,14 58,12 38,19 C26,23 18,27 14,28 C18,29 26,33 38,37 C58,44 82,42 92,28 Z"
        fill="#fcf5e6"
      />
      {/* Kohaku patches clipped inside body */}
      <g clipPath={`url(#koi-body-${idSuffix})`}>
        <ellipse cx="74" cy="25" rx="15" ry="11" fill={color} />
        <ellipse cx="48" cy="32" rx="12" ry="9" fill={color} />
        <ellipse cx="58" cy="19" rx="5" ry="3.5" fill="#182438" />
        <ellipse cx="36" cy="28" rx="4" ry="3" fill="#182438" />
      </g>
      <circle cx="83" cy="21" r="1.7" fill="#141e30" />
      <circle cx="83" cy="35" r="1.7" fill="#141e30" />
    </svg>
  );
}

export function KoiPondLayer({ rippleTick }: { rippleTick: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const splashRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to('.koi-one', {
          x: 26,
          y: -18,
          rotation: -12,
          duration: 4.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        gsap.to('.koi-two', {
          x: -24,
          y: 16,
          rotation: 10,
          duration: 5.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        gsap.to('.pond-ring-anim', {
          scale: 1.35,
          opacity: 0,
          duration: 3.8,
          stagger: 1.2,
          repeat: -1,
          ease: 'power1.out',
          transformOrigin: '50% 50%',
        });
      });
    }, containerRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  useEffect(() => {
    if (rippleTick === 0 || !splashRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      splashRef.current,
      { scale: 0.72, opacity: 0.65 },
      { scale: 1.38, opacity: 0, duration: 0.75, ease: 'power2.out' }
    );
  }, [rippleTick]);

  return (
    <div ref={containerRef} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Concentric water ripples */}
      <div className="absolute left-[14%] bottom-[16%] w-32 h-32 rounded-full border border-paper/15 flex items-center justify-center">
        <div className="w-20 h-20 rounded-full border border-paper/12 flex items-center justify-center">
          <div className="w-10 h-10 rounded-full border border-paper/10" />
        </div>
        <span className="pond-ring-anim absolute inset-0 rounded-full border border-paper/25 opacity-40" />
      </div>

      <div className="absolute right-[13%] top-[20%] w-36 h-36 rounded-full border border-paper/15 flex items-center justify-center">
        <div className="w-24 h-24 rounded-full border border-paper/12 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full border border-paper/10" />
        </div>
        <span className="pond-ring-anim absolute inset-0 rounded-full border border-paper/25 opacity-40" />
      </div>

      {/* Splash ripple centered on the bowl area when a topping drops in */}
      <span
        ref={splashRef}
        className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] rounded-full border-2 border-focus-inner/70 opacity-0"
      />

      {/* Two Kohaku koi fish */}
      <div className="koi-one absolute left-[4%] md:left-[12%] top-[10%] md:top-auto md:bottom-[12%] w-20 h-10 md:w-28 md:h-14 -rotate-[45deg]">
        <KoiFishSvg idSuffix="a" color="#d84f2a" />
      </div>
      <div className="koi-two absolute right-[4%] md:right-[11%] top-[12%] md:top-[22%] w-20 h-10 md:w-28 md:h-14 rotate-[128deg]">
        <KoiFishSvg idSuffix="b" color="#e05b2c" />
      </div>
    </div>
  );
}
