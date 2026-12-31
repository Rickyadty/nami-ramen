'use client';

import { useRef, useState } from 'react';
import { BagModal } from '@/components/cart/BagModal';
import { BowlBuilderSection } from '@/components/customize/BowlBuilderSection';
import { HeroSection } from '@/components/home/HeroSection';
import { HouseMenuSection } from '@/components/home/HouseMenuSection';
import { VisitSection } from '@/components/home/VisitSection';
import { FooterSection } from '@/components/layout/FooterSection';
import { MobileDrawer } from '@/components/layout/MobileDrawer';
import { Navbar } from '@/components/layout/Navbar';
import { BootSplash } from '@/components/ui/BootSplash';
import { useActiveSection } from '@/hooks/use-active-section';
import { useCartStore } from '@/stores/cart-store';

export default function HomePage() {
  const { activeSection, headerVisible, notifyProgrammaticScroll } = useActiveSection();
  const announcement = useCartStore((s) => s.announcement);

  const mobileDialogRef = useRef<HTMLDialogElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleOpenMobileMenu = () => {
    const dialog = mobileDialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    document.documentElement.classList.add('menu-open');
    setMobileMenuOpen(true);
  };

  return (
    <>
      <BootSplash />

      <Navbar
        activeSection={activeSection}
        headerVisible={headerVisible}
        onNavigateStart={notifyProgrammaticScroll}
        onOpenMobileMenu={handleOpenMobileMenu}
        mobileMenuOpen={mobileMenuOpen}
      />

      <MobileDrawer
        dialogRef={mobileDialogRef}
        activeSection={activeSection}
        onNavigateStart={notifyProgrammaticScroll}
        onClosed={() => setMobileMenuOpen(false)}
      />

      <main>
        <HeroSection />
        <BowlBuilderSection />
        <HouseMenuSection />
        <VisitSection />
      </main>

      <FooterSection onNavigateStart={notifyProgrammaticScroll} />

      <BagModal onNavigateStart={notifyProgrammaticScroll} />

      <div id="announcer" role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {announcement}
      </div>
    </>
  );
}
