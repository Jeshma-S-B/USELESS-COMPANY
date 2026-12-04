import React, { useEffect, useState } from 'react';
import { Search, ShoppingBag, Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
}

const NAV_LINKS = [
  { label: 'HOME', href: '#home' },
  { label: 'THE COLLECTION', href: '#collection' },
  { label: 'OUR PHILOSOPHY', href: '#philosophy' },
  { label: 'ABOUT', href: '#about' },
];

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenSearch,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['home', 'collection', 'philosophy', 'about'];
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
            ? 'bg-[#111511]/95 backdrop-blur-md border-b border-[#F4F1E8]/15 py-3.5 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
            : 'bg-transparent border-b border-transparent py-5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          {/* Left: Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="group flex items-center gap-2.5 text-[#F4F1E8] focus:outline-none"
          >
            <span className="inline-block w-2.5 h-2.5 bg-[#B8F542] transition-transform duration-300 group-hover:rotate-45" />
            <span className="font-display font-bold text-lg sm:text-xl tracking-[-0.04em] uppercase">
              THE USELESS<sup className="text-[#B8F542] ml-0.5 text-xs">®</sup>
            </span>
          </a>

          {/* Center: Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8 lg:gap-11"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`relative font-mono text-[11px] tracking-[0.18em] uppercase transition-colors duration-200 py-1 ${
                    isActive
                      ? 'text-[#B8F542]'
                      : 'text-[#F4F1E8]/80 hover:text-[#F4F1E8]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 -bottom-0.5 h-[1.5px] bg-[#B8F542] transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search useless products"
              className="group flex items-center gap-2 text-[#F4F1E8] hover:text-[#B8F542] transition-colors p-1.5 cursor-pointer"
            >
              <Search className="w-[18px] h-[18px] stroke-[1.75]" />
              <span className="hidden lg:inline font-mono text-[10px] tracking-[0.16em] text-[#777777] group-hover:text-[#B8F542] transition-colors">
                SEARCH
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open cart with ${cartCount} items`}
              className="group relative flex items-center gap-2 border border-[#F4F1E8]/25 hover:border-[#B8F542] px-3 py-1.5 transition-colors cursor-pointer bg-[#111511]/40"
            >
              <ShoppingBag className="w-4 h-4 text-[#F4F1E8] group-hover:text-[#B8F542] transition-colors stroke-[1.75]" />
              <span className="hidden sm:inline font-mono text-[10px] tracking-[0.16em] text-[#F4F1E8]">
                BAG
              </span>
              <span
                className={`min-w-[20px] h-5 px-1 flex items-center justify-center font-mono text-[10px] font-bold transition-transform duration-200 ${
                  cartCount > 0
                    ? 'bg-[#B8F542] text-[#111511] scale-100'
                    : 'bg-[#F4F1E8]/15 text-[#F4F1E8]'
                }`}
              >
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open mobile menu"
              className="md:hidden text-[#F4F1E8] hover:text-[#B8F542] transition-colors p-1.5 cursor-pointer"
            >
              <Menu className="w-6 h-6 stroke-[1.75]" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Brutalist Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-[#111511] text-[#F4F1E8] flex flex-col justify-between p-6 swiss-grid-dark">
          <div className="flex items-center justify-between border-b border-[#F4F1E8]/15 pb-4">
            <span className="font-display font-bold text-xl tracking-[-0.04em]">
              THE USELESS<sup className="text-[#B8F542]">®</sup>
            </span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close mobile menu"
              className="p-2 border border-[#F4F1E8]/25 text-[#F4F1E8] hover:bg-[#B8F542] hover:text-[#111511] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-col gap-5 my-auto">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="group flex items-baseline justify-between border-b border-[#F4F1E8]/10 pb-4"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-[#B8F542]">
                    0{idx + 1}
                  </span>
                  <span className="font-display font-bold text-4xl tracking-[-0.03em] group-hover:text-[#B8F542] transition-colors">
                    {link.label}
                  </span>
                </div>
                <ArrowUpRight className="w-6 h-6 text-[#777777] group-hover:text-[#B8F542]" />
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-[#F4F1E8]/15 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#777777]">
            <span>WE SELL NOTHING YOU NEED.</span>
            <span className="text-[#B8F542]">USEFULNESS: 0.00%</span>
          </div>
        </div>
      )}
    </>
  );
};

