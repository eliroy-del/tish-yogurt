import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { tishYogurtConfig } from '../data/tishYogurtData';

interface NavbarProps {
  onNavigateHome: () => void;
  onOpenInquiry: () => void;
}

export function Navbar({ onNavigateHome, onOpenInquiry }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#231B16]/10 bg-[#FAF4EF]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          onClick={(event) => {
            event.preventDefault();
            setMobileMenuOpen(false);
            onNavigateHome();
          }}
          className="font-serif text-xl font-medium tracking-tight text-[#231B16] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#231B16]"
        >
          {tishYogurtConfig.brand.name}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        {tishYogurtConfig.navigation.length > 0 && (
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5C4E46]"
          >
            {tishYogurtConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#231B16] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#231B16] after:transition-all after:duration-150 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#231B16]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenInquiry}
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-full bg-[#2B1F19] px-5 py-2 text-sm font-medium text-[#FAF6F0] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#19120E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B1F19]"
          >
            {tishYogurtConfig.hero.secondaryCta}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#231B16]/15 bg-white text-[#231B16] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231B16]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Compact mobile navigation panel */}
      {mobileMenuOpen && (
        <div className="border-t border-[#DFDBD2] bg-[#F8F6F1] px-4 py-4 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {tishYogurtConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-md px-2 text-base font-medium text-[#1C1B18] hover:bg-[#EFECE5]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenInquiry();
              }}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#243E2D] px-4 py-2.5 text-sm font-medium text-[#F8F6F1]"
            >
              {tishYogurtConfig.hero.secondaryCta}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
