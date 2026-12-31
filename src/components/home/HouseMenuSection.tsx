'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { ChopsticksSvg } from '@/components/ui/ChopsticksSvg';
import { RamenBowlVisual } from '@/components/ui/RamenBowlVisual';
import { WavyDivider } from '@/components/ui/WavyDivider';
import { HOUSE_MENU } from '@/data/menu';
import { formatIDR } from '@/lib/format';
import { useCartStore } from '@/stores/cart-store';

gsap.registerPlugin(ScrollTrigger);

export function HouseMenuSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const addHouseDishToBag = useCartStore((s) => s.addHouseDishToBag);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('.menu-dish-row').forEach((row) => {
          gsap.from(row, {
            y: 36,
            opacity: 0,
            duration: 0.72,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 86%',
              once: true,
            },
          });
        });
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section id="menu" ref={sectionRef} className="bg-washi py-16 md:py-24">
      <div className="mx-auto max-w-[1160px] px-6 md:px-12">
        <header className="text-center mb-10 md:mb-14">
          <h2 className="font-serif font-black text-[38px] md:text-[56px] leading-tight tracking-[-0.02em] text-ink">
            House favourites
          </h2>
          <p className="mt-2.5 text-[15px] md:text-[17.5px] font-medium text-ink-soft">
            Three broths, from light to rich.
          </p>
        </header>

        <WavyDivider />

        <div>
          {HOUSE_MENU.map((dish, idx) => {
            const bowlLeft = dish.bowlSide === 'left';
            return (
              <div key={dish.id}>
                <article className="menu-dish-row grid grid-cols-1 md:grid-cols-12 items-center gap-8 md:gap-12 py-12 md:py-16">
                  {/* Bowl image column */}
                  <div
                    className={`md:col-span-6 flex justify-center ${
                      bowlLeft ? 'md:order-1' : 'md:order-2'
                    }`}
                  >
                    <div className="relative p-4 md:p-5 rounded-full border border-ink/20">
                      <RamenBowlVisual
                        baseImage={dish.image}
                        alt={`${dish.name} ramen bowl`}
                        sizes="(max-width: 768px) 244px, 316px"
                        className="w-[244px] md:w-[316px]"
                      />
                      <div
                        className={`absolute bottom-[6%] w-[78%] pointer-events-none ${
                          bowlLeft ? 'left-[-6%] -rotate-[12deg]' : 'right-[-6%] rotate-[12deg]'
                        }`}
                      >
                        <ChopsticksSvg className="w-full h-auto" />
                      </div>
                    </div>
                  </div>

                  {/* Description & CTA column */}
                  <div
                    className={`md:col-span-6 flex flex-col items-center md:items-start text-center md:text-left ${
                      bowlLeft ? 'md:order-2 md:pl-4' : 'md:order-1 md:pr-4 md:pl-10'
                    }`}
                  >
                    <span className="text-[11.5px] md:text-[12.5px] font-bold tracking-[0.14em] text-ink-soft uppercase">
                      {dish.eyebrow}
                    </span>
                    <h3 className="mt-2 font-serif italic font-extrabold text-[40px] md:text-[54px] leading-none text-vermilion">
                      {dish.name}
                    </h3>
                    <p className="mt-4 max-w-[340px] text-[14.5px] md:text-[16px] leading-relaxed font-medium text-ink">
                      {dish.description}
                    </p>

                    <div className="mt-7 flex items-center gap-6 md:gap-8">
                      <span className="text-[20px] md:text-[22px] font-extrabold text-ink tabular-nums">
                        {formatIDR(dish.price)}
                      </span>
                      <motion.button
                        type="button"
                        id={`dish${idx}`}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.96 }}
                        aria-label={`Add ${dish.name} ${formatIDR(dish.price)} to bag`}
                        onClick={() => addHouseDishToBag(idx, `dish${idx}`)}
                        className="h-[44px] min-w-[136px] px-5 bg-ink text-paper text-[14.5px] font-bold hover:bg-vermilion transition-colors cursor-pointer"
                      >
                        Add to bag
                      </motion.button>
                    </div>
                  </div>
                </article>
                {idx < HOUSE_MENU.length - 1 && <WavyDivider />}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
