import React, { useEffect, useRef, useState } from 'react';
import { Search, ShoppingBag, Menu, X, ArrowUpRight } from 'lucide-react';
import { useDialogA11y } from '../hooks/useDialogA11y';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
}

const NAV_LINKS = [
  { label: 'HOME', href: '#home', index: '01' },
  { label: 'COLLECTION', href: '#collection', index: '02' },
  { label: 'MYSTERY VAULT', href: '#mystery-box', index: '03' },
  { label: 'PHILOSOPHY', href: '#philosophy', index: '04' },
  { label: 'ABOUT', href: '#about', index: '05' },
];

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenSearch,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  const mobileDialogRef = useRef<HTMLDivElement>(null);
  const mobileCloseBtnRef = useRef<HTMLButtonElement>(null);

  useDialogA11y(
    mobileMenuOpen,
    () => setMobileMenuOpen(false),
    mobileDialogRef,
    mobileCloseBtnRef
  );

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const sections = [
        'home',
        'collection',
        'mystery-box',
        'philosophy',
        'about',
      ];
      const scrollPosition = window.scrollY + 180;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(`#${id}`);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#171A18]/92 backdrop-blur-md border-b border-[#F3F0E8]/12 py-3.5 shadow-[0_12px_36px_rgba(0,0,0,0.35)]'
            : 'bg-gradient-to-b from-[#171A18]/85 to-transparent border-b border-[#F3F0E8]/10 py-5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-3 md:gap-4">
          {/* Left: Brand Lockup */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="group flex items-center gap-2.5 text-[#F3F0E8] shrink-0"
          >
            <span className="relative flex items-center justify-center w-3.5 h-3.5 border border-[#B69A67]/70 transition-transform duration-300 group-hover:rotate-45">
              <span className="w-1.5 h-1.5 bg-[#B69A67]" />
            </span>
            <div className="flex items-baseline gap-2.5">
              <span className="font-display font-bold text-base sm:text-lg tracking-[-0.04em] uppercase whitespace-nowrap">
                THE USELESS
                <sup className="text-[#B69A67] ml-0.5 text-[10px]">®</sup>
              </span>
              <span className="hidden xl:inline-block font-mono text-[10px] tracking-[0.2em] text-[#AAA99F] border-l border-[#F3F0E8]/15 pl-2.5">
                ZÜRICH
              </span>
            </div>
          </a>

          {/* Center: Navigation (compact at md 768px, expanded at lg 1024px+) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center md:gap-3.5 lg:gap-7 xl:gap-9"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`group relative flex items-baseline gap-1.5 font-mono text-[10px] lg:text-[11px] tracking-[0.16em] lg:tracking-[0.18em] uppercase transition-colors duration-200 py-1 whitespace-nowrap ${
                    isActive
                      ? 'text-[#F3F0E8]'
                      : 'text-[#AAA99F] hover:text-[#F3F0E8]'
                  }`}
                >
                  <span
                    className={`hidden lg:inline text-[10px] transition-colors ${
                      isActive
                        ? 'text-[#B69A67]'
                        : 'text-[#AAA99F]/80 group-hover:text-[#B69A67]'
                    }`}
                  >
                    {link.index}
                  </span>
                  <span>{link.label}</span>
                  <span
                    className={`absolute left-0 -bottom-0.5 h-[1.5px] bg-[#B69A67] transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-1/2'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search useless products"
              className="group flex items-center gap-2 border border-[#F3F0E8]/18 hover:border-[#B69A67] bg-[#1E221F]/80 px-2.5 lg:px-3 py-1.5 text-[#F3F0E8] hover:text-[#B69A67] transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4 stroke-[1.75]" />
              <span className="hidden lg:inline font-mono text-[10px] tracking-[0.16em] text-[#AAA99F] group-hover:text-[#F3F0E8] transition-colors">
                SEARCH
              </span>
              <kbd className="hidden lg:inline-block font-mono text-[10px] text-[#AAA99F] border border-[#F3F0E8]/18 px-1.5 py-0.5 leading-none">
                /
              </kbd>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open cart with ${cartCount} items`}
              className="group relative flex items-center gap-2 border border-[#F3F0E8]/25 hover:border-[#B69A67] px-2.5 lg:px-3 py-1.5 transition-colors cursor-pointer bg-[#1E221F]/80"
            >
              <ShoppingBag className="w-4 h-4 text-[#F3F0E8] group-hover:text-[#B69A67] transition-colors stroke-[1.75]" />
              <span className="hidden lg:inline font-mono text-[10px] tracking-[0.16em] text-[#F3F0E8]">
                BAG
              </span>
              <span
                className={`min-w-[20px] h-5 px-1.5 flex items-center justify-center font-mono text-[10px] font-bold transition-colors duration-200 ${
                  cartCount > 0
                    ? 'bg-[#B69A67] text-[#171A18]'
                    : 'bg-[#173D32] text-[#F3F0E8]'
                }`}
              >
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open mobile menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden border border-[#F3F0E8]/22 p-1.5 text-[#F3F0E8] hover:border-[#B69A67] hover:text-[#B69A67] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5 stroke-[1.75]" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Brutalist Menu */}
      {mobileMenuOpen && (
        <div
          ref={mobileDialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          tabIndex={-1}
          className="fixed inset-0 z-[60] bg-[#171A18] text-[#F3F0E8] flex flex-col justify-between p-6 swiss-grid-dark"
        >
          <div className="flex items-center justify-between border-b border-[#F3F0E8]/15 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 bg-[#B69A67]" />
              <span className="font-display font-bold text-lg tracking-[-0.04em]">
                THE USELESS<sup className="text-[#B69A67] text-[10px]">®</sup>
              </span>
            </div>
            <button
              ref={mobileCloseBtnRef}
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close mobile menu"
              className="p-2 border border-[#F3F0E8]/25 text-[#F3F0E8] hover:bg-[#B69A67] hover:text-[#171A18] hover:border-[#B69A67] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-col gap-2 my-auto">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="group flex items-center justify-between border-b border-[#F3F0E8]/12 py-4"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#B69A67]">
                      {link.index}
                    </span>
                    <span
                      className={`font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] transition-colors ${
                        isActive
                          ? 'text-[#B69A67]'
                          : 'text-[#F3F0E8] group-hover:text-[#B69A67]'
                      }`}
                    >
                      {link.label}
                    </span>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#AAA99F] group-hover:text-[#B69A67] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[#F3F0E8]/15 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#AAA99F]">
            <span>WE SELL NOTHING YOU NEED.</span>
            <span className="text-[#C6D0BE]">UTILITY: 0.00%</span>
          </div>
        </div>
      )}
    </>
  );
};
