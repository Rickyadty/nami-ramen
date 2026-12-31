'use client';

import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronLeft, ChevronRight, X } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { RamenBowlVisual } from '@/components/ui/RamenBowlVisual';
import { SteamingBowlIcon } from '@/components/ui/ScallopedStamp';
import { BASE_BOWL } from '@/data/menu';
import { formatIDR, scrollToSectionId } from '@/lib/format';
import { getBagGrandTotal, useCartStore } from '@/stores/cart-store';

export function BagModal({ onNavigateStart }: { onNavigateStart: () => void }) {
  const bagOpen = useCartStore((s) => s.bagOpen);
  const bag = useCartStore((s) => s.bag);
  const bagIndex = useCartStore((s) => s.bagIndex);
  const lastModalTriggerId = useCartStore((s) => s.lastModalTriggerId);
  const closeBag = useCartStore((s) => s.closeBag);
  const removeCurrentBowl = useCartStore((s) => s.removeCurrentBowl);
  const switchBagIndex = useCartStore((s) => s.switchBagIndex);

  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  const active = bag[bagIndex] ?? null;
  const grandTotal = getBagGrandTotal(bag);

  // Manage scroll lock, Escape dismiss, and focus handoff
  useEffect(() => {
    if (bagOpen && !wasOpenRef.current) {
      wasOpenRef.current = true;
      document.documentElement.classList.add('locked');
      window.requestAnimationFrame(() => closeBtnRef.current?.focus());
    } else if (!bagOpen && wasOpenRef.current) {
      wasOpenRef.current = false;
      document.documentElement.classList.remove('locked');
      if (lastModalTriggerId) {
        const trigger = document.getElementById(lastModalTriggerId);
        window.requestAnimationFrame(() => trigger?.focus());
      }
    }
  }, [bagOpen, lastModalTriggerId]);

  useEffect(() => {
    if (!bagOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeBag();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bagOpen, closeBag]);

  useEffect(() => {
    return () => {
      document.documentElement.classList.remove('locked');
    };
  }, []);

  const handleGoMenu = () => {
    closeBag();
    onNavigateStart();
    scrollToSectionId('menu');
  };

  return (
    <AnimatePresence>
      {bagOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Your order"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeBag();
          }}
          className="fixed inset-x-0 bottom-0 top-[52px] md:top-[62px] z-40 flex items-center justify-center bg-[#091b38cc] p-4 md:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col md:flex-row w-full max-w-[350px] md:max-w-[832px] min-h-[590px] md:min-h-[536px] max-h-[calc(100svh-84px)] shadow-[0_24px_60px_rgba(4,12,28,0.6)] overflow-hidden"
          >
            {/* Left / Top Vermilion Panel with Seigaiha pattern */}
            <div className="relative md:w-[55.6%] bg-vermilion text-paper flex flex-col items-center justify-between px-6 py-6 md:py-9 overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-seigaiha-red"
                style={{
                  maskImage: 'linear-gradient(to bottom, transparent 0%, black 40%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 40%)',
                }}
              />

              <div className="relative z-10 text-center">
                <p className="text-[11px] md:text-[12px] font-bold tracking-[0.16em] text-paper/90 uppercase">
                  NAMI &nbsp;/&nbsp; BLOK M
                </p>
                <h2 className="mt-1.5 font-serif italic font-black text-[30px] md:text-[44px] leading-tight text-paper">
                  {active ? active.title : 'Nami'}
                </h2>
              </div>

              <div className="relative z-10 my-3 md:my-2 flex flex-col items-center justify-center">
                {!active ? (
                  <>
                    <SteamingBowlIcon className="w-[104px] h-[104px] md:w-[152px] md:h-[152px]" stroke="#f8ebce" />
                    <span className="mt-2 text-[11px] md:text-[12.5px] font-bold tracking-[0.16em] text-paper/85 uppercase">
                      RAMEN HOUSE
                    </span>
                  </>
                ) : (
                  <div className="relative">
                    <RamenBowlVisual
                      baseImage={active.kind === 'custom' ? BASE_BOWL.image : (active.image ?? BASE_BOWL.image)}
                      alt={active.title}
                      toppingIds={active.configuration?.toppings ?? []}
                      sizes="(max-width: 768px) 156px, 276px"
                      className="w-[152px] md:w-[272px]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-[6%] bottom-[6%] grid place-items-center w-9 h-9 md:w-12 md:h-12 rounded-full bg-paper border-2 border-vermilion text-vermilion shadow-md"
                    >
                      <Check className="w-5 h-5 md:w-6 md:h-6" strokeWidth={2.8} />
                    </span>
                  </div>
                )}
              </div>

              {/* Multi-bowl carousel controls */}
              <div className="relative z-10 flex items-center justify-between w-full min-h-[42px] md:min-h-[50px]">
                {bag.length >= 2 && active ? (
                  <>
                    <button
                      type="button"
                      id="switch-1"
                      aria-label="Previous bowl"
                      onClick={() => switchBagIndex(-1)}
                      className="grid place-items-center w-10 h-10 md:w-12 md:h-12 rounded-full border-[1.6px] border-paper text-paper hover:bg-paper/20 transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                    </button>
                    <span className="text-[11px] md:text-[12.5px] font-bold tracking-[0.06em] text-paper tabular-nums">
                      <span className="uppercase">BOWL {bagIndex + 1} / {bag.length}</span> &nbsp;•&nbsp; {formatIDR(active.unitPrice)}
                    </span>
                    <button
                      type="button"
                      id="switch1"
                      aria-label="Next bowl"
                      onClick={() => switchBagIndex(1)}
                      className="grid place-items-center w-10 h-10 md:w-12 md:h-12 rounded-full border-[1.6px] border-paper text-paper hover:bg-paper/20 transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </>
                ) : (
                  <span className="sr-only">Single or empty order preview</span>
                )}
              </div>
            </div>

            {/* Perforated punch notches & dashed seam */}
            <div
              aria-hidden="true"
              className="relative z-20 flex-none h-0 w-full md:h-auto md:w-0"
            >
              {/* Mobile horizontal dashed seam + left/right punch cutouts */}
              <div className="md:hidden absolute inset-x-3 -top-[1px] border-t-2 border-dashed border-ink/35" />
              <span className="md:hidden absolute -left-3 -top-3 w-6 h-6 rounded-full bg-[#091b38]" />
              <span className="md:hidden absolute -right-3 -top-3 w-6 h-6 rounded-full bg-[#091b38]" />
              {/* Desktop vertical dashed seam + top/bottom punch cutouts */}
              <div className="hidden md:block absolute -left-[1px] top-3 bottom-3 border-l-2 border-dashed border-ink/35" />
              <span className="hidden md:block absolute -left-3 -top-3 w-6 h-6 rounded-full bg-[#091b38]" />
              <span className="hidden md:block absolute -left-3 -bottom-3 w-6 h-6 rounded-full bg-[#091b38]" />
            </div>

            {/* Right / Bottom Washi Cream Order Details Panel */}
            <div className="relative flex-1 bg-washi text-ink flex flex-col px-6 md:px-8 py-5 md:py-7 overflow-y-auto">
              <div className="flex items-center justify-between">
                <h3 className="font-serif font-black text-[26px] md:text-[36px] leading-none text-ink">
                  Your order
                </h3>
                <button
                  ref={closeBtnRef}
                  type="button"
                  id="close"
                  aria-label="Close order summary"
                  onClick={closeBag}
                  className="grid place-items-center w-10 h-10 md:w-11 md:h-11 rounded-full border-[1.4px] border-ink/55 text-ink hover:bg-ink hover:text-paper transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4 md:w-5 md:h-5" strokeWidth={2} aria-hidden="true" />
                </button>
              </div>

              <div className="mt-4 md:mt-5 border-t-[1.5px] border-ink/75" />

              {/* Itemized order list or empty message */}
              <div className="flex-1 py-4 md:py-5 overflow-y-auto">
                {!active ? (
                  <div>
                    <p className="text-[16px] md:text-[18px] font-bold text-ink">
                      Your bag is empty.
                    </p>
                    <p className="mt-1.5 text-[14px] md:text-[15px] font-medium text-ink-soft">
                      Pick a bowl from the house menu.
                    </p>
                  </div>
                ) : (
                  <ul className="space-y-3">
                    {active.lines.map((line, i) => (
                      <li key={`${line.name}-${i}`} className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`relative shrink-0 w-7 h-7 md:w-8 md:h-8 rounded-full overflow-hidden ${
                              line.isRound ? '' : 'bg-[#fbf3de] border border-ink/25 p-0.5'
                            }`}
                          >
                            <Image
                              src={line.image}
                              alt=""
                              fill
                              sizes="36px"
                              className="object-contain"
                            />
                          </span>
                          <span className="text-[14px] md:text-[15.5px] font-bold text-ink truncate">
                            {line.name}
                          </span>
                        </div>
                        <span className="shrink-0 text-[14px] md:text-[15.5px] font-bold text-ink tabular-nums">
                          {formatIDR(line.price)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Footer total + CTAs */}
              <div className="pt-3 border-t-[1.5px] border-ink/75">
                <div className="flex items-baseline justify-between mb-4">
                  <span className="text-[15px] md:text-[16.5px] font-bold text-ink">Total</span>
                  <span className="text-[24px] md:text-[30px] font-extrabold text-vermilion tabular-nums leading-none">
                    {formatIDR(grandTotal)}
                  </span>
                </div>

                <button
                  type="button"
                  id="next"
                  onClick={handleGoMenu}
                  className="w-full h-[44px] md:h-[48px] bg-ink text-paper text-[14.5px] md:text-[15.5px] font-bold hover:bg-[#1a3566] transition-colors cursor-pointer"
                >
                  View house menu
                </button>

                {active && (
                  <button
                    type="button"
                    id="remove"
                    onClick={removeCurrentBowl}
                    className="w-full h-[36px] mt-1 text-[13px] md:text-[14px] font-bold text-vermilion hover:text-vermilion-dark transition-colors cursor-pointer"
                  >
                    Remove bowl
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
