'use client';

import { ShoppingBag, X } from 'lucide-react';
import { useEffect } from 'react';
import { NAV_ITEMS } from '@/data/menu';
import { closeDialogWithFallback, scrollToSectionId } from '@/lib/format';
import { useCartStore } from '@/stores/cart-store';
import type { SectionId } from '@/types/ramen';

interface MobileDrawerProps {
  dialogRef: React.RefObject<HTMLDialogElement | null>;
  activeSection: SectionId;
  onNavigateStart: () => void;
  onClosed: () => void;
}

export function MobileDrawer({
  dialogRef,
  activeSection,
  onNavigateStart,
  onClosed,
}: MobileDrawerProps) {
  const bagCount = useCartStore((s) => s.bag.length);
  const openBag = useCartStore((s) => s.openBag);

  const handleClose = async () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    await closeDialogWithFallback(dialog);
    document.documentElement.classList.remove('menu-open');
    onClosed();
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onCancel = (e: Event) => {
      if (e.cancelable) {
        e.preventDefault();
        void handleClose();
      }
    };

    const onBackdropClick = (e: MouseEvent) => {
      if (e.target === dialog) {
        void handleClose();
      }
    };

    dialog.addEventListener('cancel', onCancel);
    dialog.addEventListener('click', onBackdropClick);
    return () => {
      dialog.removeEventListener('cancel', onCancel);
      dialog.removeEventListener('click', onBackdropClick);
    };
  });

  const handleNav = async (id: SectionId) => {
    await handleClose();
    onNavigateStart();
    scrollToSectionId(id);
  };

  const handleOpenBag = async () => {
    await handleClose();
    openBag('menu-toggle');
  };

  return (
    <dialog id="mobile-menu" ref={dialogRef} aria-label="Nami navigation">
      <button
        type="button"
        onClick={() => void handleClose()}
        aria-label="Close menu"
        autoFocus
        className="fixed z-10 top-[26px] right-3 -translate-y-1/2 grid place-items-center w-11 h-11 text-ink cursor-pointer"
      >
        <X className="w-7 h-7" strokeWidth={2.3} aria-hidden="true" />
      </button>

      <div className="menu-panel">
        <nav aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-current={activeSection === item.id ? 'page' : 'false'}
              onClick={() => void handleNav(item.id)}
              className="flex items-center justify-between w-full min-h-[54px] text-[21px] font-bold tracking-tight text-ink border-t first:border-t-0 border-ink/20 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => void handleOpenBag()}
          className="open-bag flex items-center gap-3 w-full min-h-[52px] mt-3 px-4 bg-ink text-paper text-[18px] font-bold hover:bg-[#1a3566] transition-colors cursor-pointer"
        >
          <ShoppingBag className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
          <span>Bag</span>
          <span className="ml-auto grid place-items-center min-w-[26px] h-[26px] px-1.5 rounded-full bg-vermilion text-paper text-[13px] font-extrabold tabular-nums">
            {bagCount}
          </span>
        </button>
      </div>
    </dialog>
  );
}
