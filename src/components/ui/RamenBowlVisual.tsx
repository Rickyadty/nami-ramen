'use client';

import { AnimatePresence, motion } from 'motion/react';
import Image from 'next/image';
import { getToppingById } from '@/data/toppings';

interface RamenBowlVisualProps {
  baseImage: string;
  alt: string;
  toppingIds?: number[];
  sizes?: string;
  priority?: boolean;
  className?: string;
}

export function RamenBowlVisual({
  baseImage,
  alt,
  toppingIds = [],
  sizes = '(max-width: 768px) 260px, 340px',
  priority = false,
  className = '',
}: RamenBowlVisualProps) {
  const orderedToppings = toppingIds
    .map((id) => getToppingById(id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t))
    .sort((a, b) => a.layer.zIndex - b.layer.zIndex);

  return (
    <div
      className={`relative aspect-square rounded-full select-none ${className}`}
      style={{ filter: 'drop-shadow(0 16px 24px rgba(10, 22, 44, 0.34))' }}
    >
      <Image
        src={baseImage}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        draggable={false}
        className="object-contain rounded-full pointer-events-none"
      />

      {orderedToppings.length > 0 && (
        <div
          aria-hidden="true"
          className="absolute inset-[11%] rounded-full overflow-hidden pointer-events-none"
        >
          <AnimatePresence>
            {orderedToppings.map((t) => (
              <div
                key={t.id}
                style={{
                  position: 'absolute',
                  left: `${t.layer.xPct}%`,
                  top: `${t.layer.yPct}%`,
                  width: `${t.layer.sizePct}%`,
                  height: `${t.layer.sizePct}%`,
                  zIndex: t.layer.zIndex,
                  transform: `translate(-50%, -50%) rotate(${t.layer.rotateDeg}deg)`,
                  filter: 'drop-shadow(0 4px 6px rgba(42, 22, 4, 0.36))',
                }}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.55 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.65 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={t.image}
                    alt=""
                    fill
                    sizes="180px"
                    draggable={false}
                    className="object-contain"
                  />
                </motion.div>
              </div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
