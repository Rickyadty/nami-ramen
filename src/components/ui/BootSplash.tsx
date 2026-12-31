'use client';

import { AnimatePresence, motion } from 'motion/react';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export function BootSplash() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const id = window.setTimeout(() => setVisible(false), 360);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          id="boot"
          role="status"
          aria-live="polite"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-paper text-ink pointer-events-none"
        >
          <Image
            src="/images/decorations/nami.svg"
            alt=""
            width={76}
            height={76}
            priority
          />
          <span className="font-sans text-xl font-bold tracking-tight">Nami Ramen House</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
