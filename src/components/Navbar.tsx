import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Keahlian', href: '#keahlian' },
  { label: 'Karya', href: '#karya' },
  { label: 'Kontak', href: '#kontak' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#EAD2D9] bg-[#FFFCFD]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1180px] items-center justify-between gap-8 px-4 sm:px-6 lg:h-16 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#atas"
          className="font-serif text-xl font-semibold tracking-tight text-[#291D21] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E4457]"
        >
          {PROFILE.shortName}
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#695259]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 transition-colors duration-150 hover:text-[#8E4457] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#8E4457] after:transition-all after:duration-150 hover:after:w-full whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E4457]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#kontak"
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#8E4457] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#733344] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E4457]"
          >
            Hubungi Saya
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="menu-seluler"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#EAD2D9] bg-white text-[#291D21] transition-colors duration-150 hover:bg-[#FDF4F6] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E4457]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="menu-seluler"
          aria-label="Navigasi seluler"
          className="border-t border-[#EAD2D9] bg-[#FFFCFD] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#291D21] transition-colors duration-150 hover:bg-[#FDF4F6] hover:text-[#8E4457] whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#kontak"
              onClick={handleLinkClick}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg bg-[#8E4457] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#733344] whitespace-nowrap sm:hidden"
            >
              Hubungi Saya
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
