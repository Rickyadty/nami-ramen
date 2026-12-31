'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { ChopsticksSvg } from '@/components/ui/ChopsticksSvg';
import { HankoSeal } from '@/components/ui/HankoSeal';
import { ScallopedStamp } from '@/components/ui/ScallopedStamp';
import { BRAND, HERO_BOWLS } from '@/data/menu';
import { useCartStore } from '@/stores/cart-store';

gsap.registerPlugin(ScrollTrigger);

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
}

function getReducedMotionSnapshot() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgParallaxRef = useRef<HTMLDivElement>(null);
  const chopstickFloatRef = useRef<HTMLDivElement>(null);

  const prefersReduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );
  const [heroIndex, setHeroIndex] = useState(0);
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const heroPaused = userPaused ?? prefersReduced;

  const announce = useCartStore((s) => s.announce);
  const bagOpen = useCartStore((s) => s.bagOpen);

  // Auto-cycle hero bowls every 5 seconds unless paused or bag modal is open
  useEffect(() => {
    if (heroPaused || bagOpen) return;
    const timer = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_BOWLS.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [heroPaused, bagOpen]);

  // GSAP ScrollTrigger parallax on Mount Fuji backdrop & gentle chopstick sway
  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (bgParallaxRef.current) {
          gsap.to(bgParallaxRef.current, {
            yPercent: 10,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
        if (chopstickFloatRef.current) {
          gsap.to(chopstickFloatRef.current, {
            y: -6,
            rotation: 2.5,
            duration: 3.2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        }
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  const currentBowl = HERO_BOWLS[heroIndex];

  const handleTogglePause = () => {
    const next = !heroPaused;
    setUserPaused(next);
    announce(next ? 'Hero slideshow paused.' : 'Hero slideshow playing.');
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden bg-washi pt-[52px] md:pt-[62px] min-h-[690px] md:min-h-[650px] flex items-center"
    >
      {/* GSAP parallax Mount Fuji ukiyo-e backdrop */}
      <div
        ref={bgParallaxRef}
        aria-hidden="true"
        className="absolute inset-0 -top-6 bottom-0 pointer-events-none select-none"
      >
        <Image
          src="/images/decorations/hero-fuji-bg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[62%_88%]"
        />
      </div>

      {/* Soft left cream wash so subtitle reads sharply over pine foliage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-[#f8ebce]/85 via-[#f8ebce]/50 md:via-[#f8ebce]/42 to-transparent"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1280px] grid-cols-1 md:grid-cols-12 items-center gap-6 md:gap-4 px-6 md:px-14 lg:px-20 py-10 md:py-12">
        {/* Left / Top Editorial Column */}
        <div className="md:col-span-6 flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex items-center gap-3">
            <HankoSeal className="w-7 h-7 md:w-[34px] md:h-[34px] text-[15px] md:text-[18px]" />
            <span className="text-[12px] md:text-[13.5px] font-bold tracking-[0.14em] text-ink uppercase">
              {BRAND.heroEyebrow}
            </span>
          </div>

          <div className="mt-5 md:mt-7 min-h-[120px] md:min-h-[214px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentBowl.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              >
                <h1 className="font-serif font-black text-[52px] sm:text-[64px] md:text-[84px] lg:text-[92px] leading-[0.93] tracking-[-0.025em] text-ink">
                  {currentBowl.title}
                  <span className="block italic font-extrabold text-vermilion">
                    {currentBowl.accent}
                  </span>
                </h1>
                <p className="mt-4 md:mt-6 text-[17px] md:text-[21px] font-bold text-ink">
                  {currentBowl.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* WCAG 2.2.2 Pause/Play control + bowl indicator dots */}
          <div className="mt-5 md:mt-6 flex items-center gap-4">
            <button
              type="button"
              id="hero-pause"
              aria-label={heroPaused ? 'Play hero slideshow' : 'Pause hero slideshow'}
              onClick={handleTogglePause}
              className="flex items-center gap-2 h-[34px] px-4 rounded-full border border-ink/45 bg-paper/90 text-ink text-[12px] font-bold hover:bg-ink hover:text-paper transition-colors cursor-pointer"
            >
              {heroPaused ? (
                <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              ) : (
                <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              )}
              <span>{heroPaused ? 'Play' : 'Pause'}</span>
            </button>

            <div className="hidden md:flex items-center gap-2" aria-label="Select hero bowl">
              {HERO_BOWLS.map((b, i) => (
                <button
                  key={b.id}
                  type="button"
                  aria-label={`Show ${b.title} ${b.accent}`}
                  aria-current={i === heroIndex ? 'true' : undefined}
                  onClick={() => setHeroIndex(i)}
                  className={`rounded-full transition-all cursor-pointer ${
                    i === heroIndex
                      ? 'w-2.5 h-2.5 bg-vermilion'
                      : 'w-2 h-2 bg-ink/30 hover:bg-ink/60'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right / Bottom Bowl Showcase */}
        <div className="md:col-span-6 relative flex justify-center md:justify-end">
          <div className="relative w-[276px] sm:w-[320px] md:w-[410px] lg:w-[440px] aspect-square">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentBowl.id}
                initial={{ opacity: 0, scale: 0.96, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.98, rotate: 2 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full h-full"
                style={{ filter: 'drop-shadow(0 18px 28px rgba(10, 22, 44, 0.34))' }}
              >
                <Image
                  src={currentBowl.image}
                  alt={`${currentBowl.title} ${currentBowl.accent}`}
                  fill
                  priority
                  sizes="(max-width: 768px) 300px, 440px"
                  className="object-contain rounded-full select-none pointer-events-none"
                />
              </motion.div>
            </AnimatePresence>

            {/* GSAP gently swaying chopsticks */}
            <div
              ref={chopstickFloatRef}
              className="absolute left-[-18%] top-[27%] w-[92%] rotate-[25deg] z-10 pointer-events-none"
            >
              <ChopsticksSvg className="w-full h-auto" />
            </div>

            {/* Scalloped vermilion circular seal */}
            <div className="absolute left-[-6%] md:left-[-10%] bottom-[4%] w-[74px] h-[74px] md:w-[98px] md:h-[98px] z-20 pointer-events-none">
              <ScallopedStamp className="w-full h-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
