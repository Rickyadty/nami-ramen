'use client';

import { motion } from 'motion/react';
import { Menu, ShoppingBag } from 'lucide-react';
import Image from 'next/image';
import { BRAND, NAV_ITEMS } from '@/data/menu';
import { scrollToSectionId } from '@/lib/format';
import { useCartStore } from '@/stores/cart-store';
import type { SectionId } from '@/types/ramen';

interface NavbarProps {
  activeSection: SectionId;
  headerVisible: boolean;
  onNavigateStart: () => void;
  onOpenMobileMenu: () => void;
  mobileMenuOpen: boolean;
}

export function Navbar({
  activeSection,
  headerVisible,
  onNavigateStart,
  onOpenMobileMenu,
  mobileMenuOpen,
}: NavbarProps) {
  const bagCount = useCartStore((s) => s.bag.length);
  const openBag = useCartStore((s) => s.openBag);

  const handleNav = (id: SectionId) => {
    onNavigateStart();
    scrollToSectionId(id);
  };

  return (
    <motion.header
      initial={false}
      animate={{
        y: headerVisible ? 0 : -68,
        opacity: headerVisible ? 1 : 0,
      }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
      className="fixed inset-x-0 top-0 z-30 h-[52px] md:h-[62px] bg-paper border-b-[1.5px] border-ink"
    >
      <div className="mx-auto flex h-full w-full max-w-[1440px] items-center justify-between px-4 md:px-6">
        {/* Left: Wave emblem + italic Fraunces wordmark */}
        <button
          type="button"
          id="logo"
          aria-label="Nami home"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 h-full pr-3 cursor-pointer"
        >
          <Image
            src="/images/decorations/nami.svg"
            alt=""
            width={38}
            height={38}
            priority
            className="w-8 h-8 md:w-[38px] md:h-[38px] shrink-0"
          />
          <span className="font-serif italic font-black text-[24px] md:text-[28px] tracking-tight text-ink hover:text-vermilion transition-colors leading-none">
            {BRAND.name}
          </span>
        </button>

        {/* Center: Desktop primary nav */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8 lg:gap-10">
          {NAV_ITEMS.map((item, i) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                id={`nav${i}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleNav(item.id)}
                className={`py-2 px-1 text-[15.5px] font-bold tracking-tight transition-colors cursor-pointer ${
                  isActive ? 'text-vermilion' : 'text-ink hover:text-vermilion'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Desktop Bag button */}
        <motion.button
          type="button"
          id="bag"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => openBag('bag')}
          className="hidden md:flex items-center justify-center gap-2.5 h-[44px] min-w-[144px] px-5 bg-ink text-paper text-[15px] font-bold hover:bg-[#1a3566] transition-colors cursor-pointer tabular-nums"
        >
          <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.8} aria-hidden="true" />
          <span>Bag ({bagCount})</span>
        </motion.button>

        {/* Right: Mobile hamburger button with bag badge */}
        <button
          type="button"
          id="menu-toggle"
          aria-label="Open menu"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          onClick={onOpenMobileMenu}
          className="md:hidden relative grid place-items-center w-11 h-11 text-ink cursor-pointer"
        >
          <Menu className="w-7 h-7" strokeWidth={2.2} aria-hidden="true" />
          {bagCount > 0 && (
            <span
              className="count absolute top-0.5 right-0 grid place-items-center min-w-[20px] h-[20px] px-1 rounded-full bg-vermilion text-paper text-[11px] font-extrabold leading-none tabular-nums shadow-[0_0_0_2px_#f8ebce]"
              aria-hidden="true"
            >
              {bagCount}
            </span>
          )}
        </button>
      </div>
    </motion.header>
  );
}
