'use client';

import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { ChopsticksSvg } from '@/components/ui/ChopsticksSvg';
import { KoiPondLayer } from '@/components/ui/KoiPondLayer';
import { RamenBowlVisual } from '@/components/ui/RamenBowlVisual';
import { BASE_BOWL } from '@/data/menu';
import { getToppingById, TOPPINGS } from '@/data/toppings';
import { formatIDR } from '@/lib/format';
import { getBuilderTotal, useCartStore } from '@/stores/cart-store';
import type { Topping } from '@/types/ramen';

interface DragState {
  active: boolean;
  toppingId: number | null;
  pointerId: number | null;
  startX: number;
  startY: number;
  x: number;
  y: number;
  moved: boolean;
  overBowl: boolean;
}

const INITIAL_DRAG: DragState = {
  active: false,
  toppingId: null,
  pointerId: null,
  startX: 0,
  startY: 0,
  x: 0,
  y: 0,
  moved: false,
  overBowl: false,
};

const ROW_CLASS: Record<0 | 1 | 2, string> = {
  0: 'md:row-start-1',
  1: 'md:row-start-2',
  2: 'md:row-start-3',
};

const MOBILE_ORDER_CLASS: Record<number, string> = {
  0: 'order-1',
  1: 'order-2',
  2: 'order-3',
  3: 'order-4',
  4: 'order-5',
  5: 'order-6',
};

export function BowlBuilderSection() {
  const bowlDropRef = useRef<HTMLDivElement>(null);
  const suppressClickRef = useRef<number | null>(null);

  const selectedToppingIds = useCartStore((s) => s.selectedToppingIds);
  const toggleTopping = useCartStore((s) => s.toggleTopping);
  const addTopping = useCartStore((s) => s.addTopping);
  const addCustomBowlToBag = useCartStore((s) => s.addCustomBowlToBag);

  const [drag, setDrag] = useState<DragState>(INITIAL_DRAG);
  const [rippleTick, setRippleTick] = useState(0);

  const total = getBuilderTotal(selectedToppingIds);
  const count = selectedToppingIds.length;
  const summaryLabel =
    count === 0 ? 'Shoyu base' : `Shoyu + ${count} ${count === 1 ? 'topping' : 'toppings'}`;

  const draggedTopping = drag.toppingId !== null ? getToppingById(drag.toppingId) : undefined;

  const isOverBowl = (clientX: number, clientY: number): boolean => {
    const el = bowlDropRef.current;
    if (!el) return false;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    const radius = Math.max(rect.width, rect.height) * 0.58;
    return Math.hypot(clientX - cx, clientY - cy) <= radius;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>, t: Topping) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    suppressClickRef.current = null;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore if capture unavailable
    }
    setDrag({
      active: true,
      toppingId: t.id,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      x: e.clientX,
      y: e.clientY,
      moved: false,
      overBowl: false,
    });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    setDrag((prev) => {
      if (!prev.active || prev.pointerId !== e.pointerId) return prev;
      const dist = Math.hypot(e.clientX - prev.startX, e.clientY - prev.startY);
      const moved = prev.moved || dist > 8;
      return {
        ...prev,
        x: e.clientX,
        y: e.clientY,
        moved,
        overBowl: moved ? isOverBowl(e.clientX, e.clientY) : false,
      };
    });
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLButtonElement>, t: Topping) => {
    if (!drag.active || drag.pointerId !== e.pointerId) return;
    const wasMoved = drag.moved;
    const droppedOnBowl = drag.overBowl;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    setDrag(INITIAL_DRAG);

    if (wasMoved) {
      suppressClickRef.current = t.id;
      if (droppedOnBowl) {
        const added = addTopping(t.id);
        if (added) setRippleTick((n) => n + 1);
      }
    }
  };

  const handleClick = (t: Topping) => {
    if (suppressClickRef.current === t.id) {
      suppressClickRef.current = null;
      return;
    }
    const willAdd = !selectedToppingIds.includes(t.id);
    toggleTopping(t.id);
    if (willAdd) setRippleTick((n) => n + 1);
  };

  return (
    <section
      id="builder"
      className="relative overflow-hidden bg-pond py-12 md:py-16 min-h-[730px] md:min-h-[690px] flex flex-col justify-center"
    >
      <KoiPondLayer rippleTick={rippleTick} />

      <div className="relative z-10 mx-auto flex w-full max-w-[1160px] flex-col items-center px-4 md:px-8">
        <header className="text-center mb-7 md:mb-8">
          <h2 className="font-serif font-black text-[38px] md:text-[56px] leading-tight tracking-[-0.02em] text-paper">
            Make it yours
          </h2>
          <p className="mt-1.5 text-[14.5px] md:text-[17px] font-medium text-paper/90">
            <span className="hidden md:inline">Drag your toppings onto the shoyu ramen.</span>
            <span className="md:hidden">Tap or drag toppings onto the shoyu ramen.</span>
          </p>
        </header>

        {/* Responsive Builder Stage: single DOM instance per #topping0..5 */}
        <div className="w-full max-w-[360px] md:max-w-[820px] flex flex-col items-center gap-6 md:grid md:grid-cols-[142px_1fr_142px] md:grid-rows-3 md:gap-x-9 md:gap-y-1 md:items-center">
          {/* Desktop red lacquer tray backgrounds (purely decorative) */}
          <div
            aria-hidden="true"
            className="hidden md:block md:col-start-1 md:row-start-1 md:row-span-3 h-full w-full lacquer-tray py-3 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="hidden md:block md:col-start-3 md:row-start-1 md:row-span-3 h-full w-full lacquer-tray py-3 pointer-events-none"
          />

          {/* Center Hinoki board + Shoyu base bowl */}
          <div className="md:col-start-2 md:row-start-1 md:row-span-3 flex items-center justify-center py-2">
            <div
              ref={bowlDropRef}
              className="relative flex items-center justify-center w-[262px] h-[244px] sm:w-[290px] sm:h-[268px] md:w-[392px] md:h-[364px]"
            >
              {/* Tilted hinoki wood plank */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-hinoki -rotate-[2.4deg]"
              />

              {/* Dashed gold highlight ring while dragging */}
              {drag.active && drag.moved && (
                <div
                  aria-hidden="true"
                  className={`absolute w-[238px] md:w-[334px] aspect-square rounded-full border-dashed z-20 pointer-events-none transition-colors ${
                    drag.overBowl
                      ? 'border-4 border-[#ffe169]'
                      : 'border-[2.5px] border-paper/60'
                  }`}
                />
              )}

              {/* Live composed bowl */}
              <RamenBowlVisual
                baseImage={BASE_BOWL.image}
                alt={`Custom Shoyu ramen bowl with ${count} ${count === 1 ? 'topping' : 'toppings'}`}
                toppingIds={selectedToppingIds}
                sizes="(max-width: 768px) 224px, 316px"
                className="relative z-10 w-[216px] sm:w-[238px] md:w-[314px]"
              />

              {/* Resting chopsticks on right edge of hinoki plank */}
              <div
                aria-hidden="true"
                className="absolute right-[-36%] md:right-[-32%] top-[44%] w-[94%] md:w-[82%] rotate-[85deg] z-20 pointer-events-none"
              >
                <ChopsticksSvg className="w-full h-auto" />
              </div>
            </div>
          </div>

          {/* Mobile 3×2 wrapper uses `display: contents` on md+ so toppings enter the 3-col desktop grid cleanly */}
          <div className="grid grid-cols-3 gap-x-3 gap-y-3 w-full md:contents">
            {TOPPINGS.map((t) => {
              const isAdded = selectedToppingIds.includes(t.id);
              const isDraggingThis = drag.active && drag.moved && drag.toppingId === t.id;
              const colClass = t.traySide === 'left' ? 'md:col-start-1' : 'md:col-start-3';

              return (
                <motion.button
                  key={t.id}
                  id={`topping${t.id}`}
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={`${t.name} ${formatIDR(t.price)}`}
                  aria-pressed={isAdded}
                  onPointerDown={(e) => handlePointerDown(e, t)}
                  onPointerMove={handlePointerMove}
                  onPointerUp={(e) => handlePointerEnd(e, t)}
                  onPointerCancel={(e) => handlePointerEnd(e, t)}
                  onClick={() => handleClick(t)}
                  className={`${MOBILE_ORDER_CLASS[t.mobileOrder]} ${colClass} ${
                    ROW_CLASS[t.trayRow]
                  } relative z-10 flex flex-col items-center justify-center py-2 md:py-2.5 touch-none cursor-grab active:cursor-grabbing select-none group`}
                >
                  {/* Cream ceramic saucer */}
                  <span className="relative grid place-items-center w-[64px] h-[64px] md:w-[78px] md:h-[78px] rounded-full bg-[#fbf3de] border-[1.5px] border-[#1d3258] shadow-[0_3px_8px_rgba(12,20,36,0.38)] group-hover:border-vermilion transition-colors">
                    <span
                      aria-hidden="true"
                      className="absolute inset-[4px] rounded-full border border-ink/25 pointer-events-none"
                    />
                    {isAdded ? (
                      <span className="grid place-items-center w-8 h-8 md:w-9 md:h-9 rounded-full bg-ink text-paper">
                        <Check className="w-4 h-4 md:w-5 md:h-5" strokeWidth={2.8} aria-hidden="true" />
                      </span>
                    ) : (
                      !isDraggingThis && (
                        <span className="relative w-[48px] h-[48px] md:w-[58px] md:h-[58px] pointer-events-none">
                          <Image
                            src={t.image}
                            alt=""
                            fill
                            sizes="64px"
                            draggable={false}
                            className="object-contain"
                          />
                        </span>
                      )
                    )}
                  </span>

                  <span className="mt-1.5 text-[12.5px] md:text-[13.5px] font-bold leading-tight text-paper">
                    {t.name}
                  </span>
                  <span className="text-[10.5px] md:text-[11px] font-semibold leading-tight text-paper/80 tabular-nums">
                    {isAdded ? 'ADDED' : t.shortPrice}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Bottom serrated paper ticket total bar */}
        <div className="mt-7 md:mt-8 w-full max-w-[356px] md:max-w-[432px] h-[68px] md:h-[72px] px-5 md:px-6 ticket-serrated flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[12.5px] md:text-[13.5px] font-semibold text-ink-soft leading-snug truncate">
              {summaryLabel}
            </p>
            <p className="text-[20px] md:text-[23px] font-extrabold text-ink leading-tight tabular-nums">
              {formatIDR(total)}
            </p>
          </div>
          <motion.button
            id="custom"
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            aria-label={`Add custom Shoyu ${formatIDR(total)} to bag`}
            onClick={() => addCustomBowlToBag('custom')}
            className="shrink-0 h-[42px] md:h-[46px] min-w-[136px] md:min-w-[162px] px-5 bg-vermilion text-paper text-[14px] md:text-[15px] font-bold hover:bg-vermilion-dark transition-colors cursor-pointer"
          >
            Add to bag
          </motion.button>
        </div>
      </div>

      {/* Floating pointer drag ghost */}
      {drag.active && drag.moved && draggedTopping && (
        <div
          aria-hidden="true"
          className="fixed z-50 w-20 h-20 md:w-24 md:h-24 pointer-events-none select-none -translate-x-1/2 -translate-y-1/2 -rotate-6"
          style={{
            left: `${drag.x}px`,
            top: `${drag.y}px`,
            filter: 'drop-shadow(0 12px 18px rgba(8,18,40,0.48))',
          }}
        >
          <Image
            src={draggedTopping.image}
            alt=""
            fill
            sizes="96px"
            className="object-contain"
          />
        </div>
      )}
    </section>
  );
}
