'use client';

import { useEffect, useRef, useState } from 'react';
import { useCartStore } from '@/stores/cart-store';
import type { SectionId } from '@/types/ramen';

const SECTION_IDS: SectionId[] = ['home', 'builder', 'menu', 'visit'];

export function useActiveSection() {
  const activeSection = useCartStore((s) => s.activeSection);
  const setActiveSection = useCartStore((s) => s.setActiveSection);
  const bagOpen = useCartStore((s) => s.bagOpen);

  const [headerVisible, setHeaderVisible] = useState(true);
  const lastScrollYRef = useRef(0);
  const programmaticUntilRef = useRef(0);

  const notifyProgrammaticScroll = () => {
    programmaticUntilRef.current = performance.now() + 950;
    setHeaderVisible(true);
  };

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the intersecting section closest to the upper reading band
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top));
        if (visible.length > 0) {
          const id = visible[0].target.id as SectionId;
          if (SECTION_IDS.includes(id)) {
            setActiveSection(id);
          }
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0, 0.2],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [setActiveSection]);

  useEffect(() => {
    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      const dy = y - lastScrollYRef.current;
      lastScrollYRef.current = y;

      if (bagOpen || performance.now() < programmaticUntilRef.current || y < 140) {
        setHeaderVisible(true);
        return;
      }
      if (dy > 8 && y > window.innerHeight * 0.65) {
        setHeaderVisible(false);
      } else if (dy < -8) {
        setHeaderVisible(true);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [bagOpen]);

  return {
    activeSection,
    headerVisible: bagOpen || headerVisible,
    notifyProgrammaticScroll,
  };
}
