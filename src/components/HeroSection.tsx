import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Product } from '../data/products';

interface HeroSectionProps {
  featuredProduct: Product;
  secondaryProduct: Product;
  onInspectProduct: (product: Product) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  featuredProduct,
  secondaryProduct,
  onInspectProduct,
}) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMousePos({ x: normX, y: normY });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[100svh] bg-[#171A18] text-[#F3F0E8] swiss-grid-dark overflow-hidden flex flex-col pt-20 pb-5 px-5 sm:px-8 lg:px-12"
    >
      {/* Subtle Museum Spotlight Gradients */}
      <div
        className="pointer-events-none absolute -top-24 right-[8%] w-[520px] h-[520px] rounded-full opacity-[0.26] blur-[140px]"
        style={{ backgroundColor: '#173D32' }}
      />
      <div
        className="pointer-events-none absolute bottom-16 right-[20%] w-[360px] h-[360px] rounded-full opacity-[0.1] blur-[120px]"
        style={{ backgroundColor: '#B69A67' }}
      />

      {/* Top Exhibition Telemetry Bar */}
      <div className="max-w-[1440px] w-full mx-auto flex flex-wrap items-center justify-between gap-3 border-y border-[#F3F0E8]/14 py-2.5 font-mono text-[10px] sm:text-[11px] tracking-[0.18em] text-[#AAA99F] animate-reveal-1">
        <div className="flex items-center gap-3">
          <span className="inline-block w-1.5 h-1.5 bg-[#B69A67]" />
          <span className="text-[#F3F0E8]">THE USELESS® — ZÜRICH GALLERY</span>
        </div>
        <div className="hidden md:block text-[#C6D0BE]">
          EXHIBITION NO. 01 // THE FUTURE OF NOTHING
        </div>
        <div className="flex items-center gap-4">
          <span>UTILITY: 0.00%</span>
          <span className="text-[#B69A67] font-bold">
            WE SELL NOTHING YOU NEED.
          </span>
        </div>
      </div>

      {/* Unified Split-Screen Exhibition Grid */}
      <div className="max-w-[1440px] w-full mx-auto flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-center py-5 lg:py-6 border-b border-[#F3F0E8]/12">
        {/* Left Exhibition Wall: Oversized Editorial Typography */}
        <div className="lg:col-span-6 lg:pr-10 xl:pr-14 flex flex-col justify-center relative z-10">
          <div className="inline-flex items-center gap-3 self-start border border-[#B69A67]/45 bg-[#1E221F] px-3.5 py-1.5 mb-5 animate-reveal-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B69A67]" />
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#C6D0BE] uppercase">
              ARCHIVE SEASON 2026 <span className="text-[#B69A67]">//</span>{' '}
              MONOGRAPH
            </span>
          </div>

          <h1 className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.84] text-[clamp(3.2rem,7.2vw,7.4rem)] animate-reveal-2">
            <span className="block text-[#F3F0E8]">THE FUTURE</span>
            <span className="block mt-1">
              <span className="font-serif-editorial italic font-normal lowercase tracking-[-0.01em] text-[#B69A67] pr-3 sm:pr-4">
                of
              </span>
              <span className="text-[#F3F0E8]">NOTHING.</span>
            </span>
          </h1>

          <p className="mt-5 text-[#F3F0E8]/85 text-base sm:text-lg leading-relaxed max-w-xl font-normal animate-reveal-3">
            An architectural exhibition of rare, Swiss-engineered objects
            liberated from utility. Designed for collectors who desire luxury
            without a single practical excuse.
          </p>

          {/* Architectural Catalog Plaque */}
          <div className="mt-6 grid grid-cols-3 border border-[#F3F0E8]/16 bg-[#1E221F]/75 max-w-xl font-mono animate-reveal-3">
            <div className="p-3.5 border-r border-[#F3F0E8]/14">
              <div className="text-[10px] tracking-[0.14em] text-[#AAA99F]">
                CURATION
              </div>
              <div className="text-xs text-[#F3F0E8] font-bold mt-1">
                ZÜRICH
              </div>
            </div>
            <div className="p-3.5 border-r border-[#F3F0E8]/14">
              <div className="text-[10px] tracking-[0.14em] text-[#AAA99F]">
                EDITION
              </div>
              <div className="text-xs text-[#C6D0BE] font-bold mt-1">
                2026 ARCHIVE
              </div>
            </div>
            <div className="p-3.5">
              <div className="text-[10px] tracking-[0.14em] text-[#AAA99F]">
                UTILITY
              </div>
              <div className="text-xs text-[#B69A67] font-bold mt-1">
                0.00%
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5 sm:gap-4 animate-reveal-4">
            <button
              type="button"
              onClick={() => scrollToSection('collection')}
              className="group inline-flex items-center gap-3.5 bg-[#B69A67] text-[#171A18] border border-[#B69A67] font-mono font-bold text-xs tracking-[0.18em] uppercase px-8 py-4.5 shadow-[0_14px_36px_rgba(182,154,103,0.22)] transition-all duration-300 hover:bg-[#F3F0E8] hover:border-[#F3F0E8] cursor-pointer"
            >
              <span>ENTER EXHIBITION</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('philosophy')}
              className="inline-flex items-center gap-3 border border-[#F3F0E8]/28 text-[#F3F0E8] font-mono text-xs tracking-[0.18em] uppercase px-6 py-4.5 transition-colors duration-300 hover:border-[#B69A67] hover:text-[#B69A67] cursor-pointer"
            >
              <span>READ MANIFESTO</span>
            </button>
          </div>
        </div>

        {/* Right Sculpture Plinth: Floating PURE NOTHING™ Composition */}
        <div className="lg:col-span-6 lg:border-l lg:border-[#F3F0E8]/14 lg:pl-10 xl:pl-14 flex items-center justify-center relative pb-6 sm:pb-7 lg:pb-3 animate-reveal-3">
          <div
            className="relative w-full max-w-[430px] sm:max-w-[480px] lg:max-w-[530px] aspect-[4/4.25] transition-transform duration-500 ease-out"
            style={
              prefersReducedMotion
                ? undefined
                : {
                    transform: `perspective(1400px) rotateY(${
                      mousePos.x * 4.5
                    }deg) rotateX(${-mousePos.y * 4.5}deg)`,
                  }
            }
          >
            {/* Gallery Vitrine Outer Frame */}
            <div className="absolute -inset-2.5 sm:-inset-3 border border-[#F3F0E8]/14 pointer-events-none" />
            <div className="absolute -top-2.5 sm:-top-3 -left-2.5 sm:-left-3 w-4 h-4 border-t border-l border-[#B69A67]" />
            <div className="absolute -top-2.5 sm:-top-3 -right-2.5 sm:-right-3 w-4 h-4 border-t border-r border-[#C6D0BE]/50" />
            <div className="absolute -bottom-2.5 sm:-bottom-3 -left-2.5 sm:-left-3 w-4 h-4 border-b border-l border-[#C6D0BE]/50" />
            <div className="absolute -bottom-2.5 sm:-bottom-3 -right-2.5 sm:-right-3 w-4 h-4 border-b border-r border-[#B69A67]" />

            {/* Rotating Gallery Seal */}
            <div className="absolute -top-6 -right-3 sm:-right-7 z-30 w-22 h-22 sm:w-26 sm:h-26 pointer-events-none">
              <svg
                viewBox="0 0 120 120"
                className="w-full h-full animate-spin-slow"
              >
                <defs>
                  <path
                    id="useless-seal-path"
                    d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                  />
                </defs>
                <circle
                  cx="60"
                  cy="60"
                  r="56"
                  fill="#171A18"
                  stroke="#B69A67"
                  strokeOpacity="0.65"
                  strokeWidth="1"
                />
                <text
                  fill="#C6D0BE"
                  fontSize="8.1"
                  fontFamily="Space Mono, monospace"
                  letterSpacing="2.1"
                >
                  <textPath href="#useless-seal-path">
                    THE FUTURE OF NOTHING • 0.00% •
                  </textPath>
                </text>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center font-mono text-[10px] font-bold text-[#B69A67]">
                01
              </div>
            </div>

            {/* Primary Floating Sculpture Frame */}
            <div
              onClick={() => onInspectProduct(featuredProduct)}
              role="button"
              tabIndex={0}
              aria-label={`Inspect ${featuredProduct.name}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onInspectProduct(featuredProduct);
                }
              }}
              className="group relative w-full h-full bg-[#1E221F] border border-[#F3F0E8]/18 overflow-hidden cursor-pointer shadow-[0_36px_90px_rgba(0,0,0,0.65)]"
            >
              <div className="w-full h-full overflow-hidden transition-transform duration-700 ease-out group-hover:scale-105">
                <img
                  src={featuredProduct.image}
                  alt={featuredProduct.name}
                  className="w-full h-full object-cover animate-float-slow"
                />
              </div>

              {/* Top Exhibit Telemetry */}
              <div className="absolute inset-x-0 top-0 p-4 flex items-center justify-between bg-gradient-to-b from-[#171A18]/85 via-[#171A18]/35 to-transparent">
                <span className="font-mono text-[10px] tracking-[0.18em] text-[#B69A67]">
                  EXHIBIT {featuredProduct.index} // {featuredProduct.sku}
                </span>
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#C6D0BE]">
                  {featuredProduct.edition}
                </span>
              </div>

              {/* Museum Caption Plaque */}
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#171A18] via-[#171A18]/92 to-transparent flex items-end justify-between gap-4 border-t border-[#F3F0E8]/12">
                <div>
                  <p className="font-serif-editorial italic text-base text-[#C6D0BE]">
                    {featuredProduct.subtitle}
                  </p>
                  <h2 className="font-display font-bold text-2xl tracking-[-0.03em] text-[#F3F0E8] mt-0.5">
                    {featuredProduct.name}
                  </h2>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-mono text-sm font-bold text-[#B69A67]">
                    ${featuredProduct.price.toLocaleString()}
                  </div>
                  <div className="font-mono text-[10px] tracking-[0.14em] text-[#AAA99F] group-hover:text-[#F3F0E8] transition-colors mt-0.5">
                    VIEW EXHIBIT →
                  </div>
                </div>
              </div>
            </div>

            {/* Secondary Counter-Parallax Exhibit Plaque */}
            <button
              type="button"
              onClick={() => onInspectProduct(secondaryProduct)}
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      transform: `translate3d(${mousePos.x * -9}px, ${
                        mousePos.y * -9
                      }px, 24px)`,
                    }
              }
              className="hidden sm:flex items-center gap-3.5 absolute -bottom-5 -left-4 lg:-left-7 z-20 bg-[#F3F0E8] text-[#171A18] border border-[#171A18]/25 hover:border-[#B69A67] p-2.5 pr-4 shadow-[0_20px_44px_rgba(0,0,0,0.45)] transition-colors duration-200 hover:bg-[#EAE5DA] cursor-pointer text-left"
            >
              <img
                src={secondaryProduct.image}
                alt={secondaryProduct.name}
                className="w-14 h-14 object-cover border border-[#171A18]/20"
              />
              <div>
                <div className="font-mono text-[10px] tracking-[0.14em] text-[#57564F]">
                  EXHIBIT {secondaryProduct.index} // {secondaryProduct.sku}
                </div>
                <div className="font-display font-bold text-sm tracking-[-0.02em]">
                  {secondaryProduct.name}
                </div>
                <div className="font-mono text-xs font-bold text-[#173D32] mt-0.5">
                  ${secondaryProduct.price.toLocaleString()}
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="max-w-[1440px] w-full mx-auto flex items-center justify-between pt-3.5">
        <button
          type="button"
          onClick={() => scrollToSection('collection')}
          className="group flex items-center gap-3 font-mono text-[10px] sm:text-[11px] tracking-[0.2em] text-[#F3F0E8]/85 hover:text-[#B69A67] transition-colors cursor-pointer"
        >
          <span className="flex items-center justify-center w-7 h-7 border border-[#F3F0E8]/25 group-hover:border-[#B69A67] transition-colors">
            <ArrowDown className="w-3.5 h-3.5 text-[#B69A67] transition-transform group-hover:translate-y-0.5" />
          </span>
          <span>EXPLORE PERMANENT EXHIBITION</span>
        </button>

        <div className="hidden sm:flex items-center gap-6 font-mono text-[10px] tracking-[0.16em] text-[#AAA99F]">
          <span>GALLERY HOURS: INDEFINITE</span>
          <span className="text-[#C6D0BE]">[ 06 EXHIBITS ARCHIVED ]</span>
        </div>
      </div>
    </section>
  );
};
