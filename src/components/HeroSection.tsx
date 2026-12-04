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

  const specularX = 50 + mousePos.x * 28;
  const specularY = 38 + mousePos.y * 24;

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[100svh] bg-[#171A18] text-[#F3F0E8] swiss-grid-dark overflow-hidden flex flex-col pt-20 pb-5 px-5 sm:px-8 lg:px-12"
    >
      {/* Dramatic Architectural Studio Lighting */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-32 right-[4%] w-[640px] h-[640px] rounded-full opacity-[0.3] blur-[150px]"
          style={{ backgroundColor: '#173D32' }}
        />
        <div
          className="absolute top-[22%] right-[12%] w-[420px] h-[420px] rounded-full opacity-[0.14] blur-[130px] transition-transform duration-700 ease-out"
          style={{
            backgroundColor: '#B69A67',
            transform: prefersReducedMotion
              ? undefined
              : `translate3d(${mousePos.x * -18}px, ${mousePos.y * -14}px, 0)`,
          }}
        />
        <div
          className="absolute -bottom-28 -left-24 w-[460px] h-[460px] rounded-full opacity-[0.12] blur-[140px]"
          style={{ backgroundColor: '#B69A67' }}
        />
      </div>

      {/* Top Exhibition Telemetry Bar */}
      <div className="max-w-[1440px] w-full mx-auto flex flex-wrap items-center justify-between gap-3 border-y border-[#F3F0E8]/14 py-2.5 font-mono text-[10px] sm:text-[11px] tracking-[0.18em] text-[#AAA99F] animate-reveal-1 relative z-10">
        <div className="flex items-center gap-3">
          <span className="inline-block w-1.5 h-1.5 bg-[#B69A67]" />
          <span className="text-[#F3F0E8]">THE USELESS® — ZÜRICH GALLERY</span>
        </div>
        <div className="hidden md:block text-[#C6D0BE]">
          EXHIBITION NO. 01 // LUXURY OF NON-UTILITY
        </div>
        <div className="flex items-center gap-4">
          <span>UTILITY: 0.00%</span>
          <span className="text-[#B69A67] font-bold">
            WE SELL NOTHING YOU NEED.
          </span>
        </div>
      </div>

      {/* Split-Screen Editorial Exhibition Grid */}
      <div className="max-w-[1440px] w-full mx-auto flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0 items-center py-6 lg:py-8 border-b border-[#F3F0E8]/12 relative z-10">
        {/* Left Exhibition Wall: Oversized Typography & Statement */}
        <div className="lg:col-span-6 lg:pr-10 xl:pr-14 flex flex-col justify-center relative z-10">
          <div className="inline-flex items-center gap-3 self-start border border-[#B69A67]/45 bg-[#1E221F]/90 px-3.5 py-1.5 mb-5 animate-reveal-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B69A67]" />
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#C6D0BE] uppercase">
              ARCHIVE SEASON 2026 <span className="text-[#B69A67]">//</span>{' '}
              ZÜRICH MONOGRAPH
            </span>
          </div>

          <h1 className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.83] text-[clamp(3.2rem,7.4vw,7.6rem)] animate-reveal-2">
            <span className="block text-[#F3F0E8]">THE FUTURE</span>
            <span className="block mt-1.5">
              <span className="font-serif-editorial italic font-normal lowercase tracking-[-0.015em] text-[#B69A67] pr-3 sm:pr-4">
                of
              </span>
              <span className="hero-metallic-text">NOTHING.</span>
            </span>
          </h1>

          <div className="mt-5 pl-4 sm:pl-5 border-l border-[#B69A67]/60 max-w-xl animate-reveal-3">
            <p className="text-[#F3F0E8]/88 text-base sm:text-lg leading-relaxed font-normal">
              Engineered in Zürich to solve{' '}
              <span className="font-serif-editorial italic text-[#B69A67] text-xl">
                absolutely zero problems.
              </span>{' '}
              Museum-grade emptiness crafted for collectors who already own
              everything—and still insist on buying nothing.
            </p>
          </div>

          {/* Architectural Catalog Plaque */}
          <div className="relative mt-6 grid grid-cols-3 border border-[#F3F0E8]/16 bg-[#1E221F]/80 max-w-xl font-mono animate-reveal-3">
            <div className="pointer-events-none absolute -top-px -left-px w-2.5 h-2.5 border-t border-l border-[#B69A67]" />
            <div className="pointer-events-none absolute -bottom-px -right-px w-2.5 h-2.5 border-b border-r border-[#B69A67]" />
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

          {/* Elegant EXPLORE COLLECTION & Manifesto Interactions */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5 sm:gap-4 animate-reveal-4">
            <button
              type="button"
              onClick={() => scrollToSection('collection')}
              className="hero-cta-sheen group relative inline-flex items-center gap-4 bg-[#B69A67] text-[#171A18] border border-[#B69A67] font-mono font-bold text-xs tracking-[0.18em] uppercase px-7 sm:px-8 py-4 shadow-[0_18px_42px_rgba(182,154,103,0.24)] transition-all duration-300 hover:bg-[#F3F0E8] hover:border-[#F3F0E8] hover:-translate-y-0.5 cursor-pointer"
            >
              <span className="w-1.5 h-1.5 bg-[#171A18] transition-transform duration-300 group-hover:rotate-45" />
              <span>EXPLORE COLLECTION</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('philosophy')}
              className="group inline-flex items-center gap-3 border border-[#F3F0E8]/28 bg-[#1E221F]/40 text-[#F3F0E8] font-mono text-xs tracking-[0.18em] uppercase px-6 py-4 transition-all duration-300 hover:border-[#B69A67] hover:text-[#B69A67] cursor-pointer"
            >
              <span>READ MANIFESTO</span>
              <span className="h-px w-4 bg-[#F3F0E8]/40 group-hover:w-6 group-hover:bg-[#B69A67] transition-all duration-300" />
            </button>
          </div>
        </div>

        {/* Right Physical Exhibition Alcove: Multi-Plane 3D Luxury Vitrine */}
        <div className="lg:col-span-6 lg:border-l lg:border-[#F3F0E8]/14 lg:pl-10 xl:pl-14 flex flex-col items-center justify-center relative pb-4 sm:pb-8 lg:pb-6 animate-reveal-3">
          {/* 3D Perspective Stage */}
          <div
            className="hero-stage-3d relative w-full max-w-[390px] sm:max-w-[460px] lg:max-w-[520px] aspect-[4/4.2] transition-transform duration-500 ease-out"
            style={
              prefersReducedMotion
                ? undefined
                : {
                    transform: `perspective(1200px) rotateY(${
                      mousePos.x * 6
                    }deg) rotateX(${-mousePos.y * 5}deg)`,
                  }
            }
          >
            {/* Plane 1 (Deep Back): Architectural Alcove & Orbital Reticle */}
            <div className="hero-plane-back pointer-events-none absolute inset-0 overflow-hidden sm:overflow-visible sm:-inset-5 border border-[#F3F0E8]/10 bg-[#141715]/70">
              {/* Metallic Corner Brackets */}
              <div className="absolute top-0 left-0 w-5 h-5 border-t border-l border-[#B69A67]/80" />
              <div className="absolute top-0 right-0 w-5 h-5 border-t border-r border-[#C6D0BE]/40" />
              <div className="absolute bottom-0 left-0 w-5 h-5 border-b border-l border-[#C6D0BE]/40" />
              <div className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-[#B69A67]/80" />

              {/* Subtle Studio Rim Glow */}
              <div
                className="absolute inset-4 opacity-55"
                style={{
                  background: `radial-gradient(circle at ${specularX}% ${specularY}%, rgba(182, 154, 103, 0.22), rgba(23, 61, 50, 0.22) 45%, transparent 72%)`,
                }}
              />

              {/* Faint Architectural Orbital Ring */}
              <svg
                viewBox="0 0 200 200"
                aria-hidden="true"
                className="absolute inset-6 w-[calc(100%-3rem)] h-[calc(100%-3rem)] opacity-20 animate-spin-slow"
              >
                <circle
                  cx="100"
                  cy="100"
                  r="94"
                  fill="none"
                  stroke="#B69A67"
                  strokeWidth="0.5"
                  strokeDasharray="3 6"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="72"
                  fill="none"
                  stroke="#F3F0E8"
                  strokeWidth="0.35"
                />
              </svg>
            </div>

            {/* Plane 2 (Floor Shadow & Monolith Pedestal Base) */}
            <div
              className="pointer-events-none absolute -bottom-5 inset-x-4 h-10 bg-black/75 blur-xl transition-transform duration-500 ease-out"
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      transform: `translate3d(${mousePos.x * -14}px, ${
                        mousePos.y * -8
                      }px, -12px)`,
                    }
              }
            />
            <div className="pointer-events-none absolute -bottom-3 inset-x-2 h-3 bg-gradient-to-b from-[#2A2E2B] to-[#121413] border-x border-b border-[#B69A67]/40" />

            {/* Plane 3 (Primary Optical Vitrine Case) */}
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
              className="hero-plane-vitrine group relative w-full h-full bg-[#1B1E1C] border border-[#F3F0E8]/22 p-2 sm:p-2.5 cursor-pointer shadow-[0_40px_95px_rgba(0,0,0,0.75)] transition-colors duration-300 hover:border-[#B69A67]/65"
            >
              {/* Inner Beveled Glass Chamber */}
              <div className="relative w-full h-full overflow-hidden border border-[#F3F0E8]/12 bg-[#141715]">
                <div className="w-full h-full overflow-hidden transition-transform duration-700 ease-out group-hover:scale-105">
                  <img
                    src={featuredProduct.image}
                    alt={featuredProduct.name}
                    className="w-full h-full object-cover animate-float-slow"
                  />
                </div>

                {/* Dramatic Vignette & Studio Depth Gradient */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171A18] via-transparent to-[#171A18]/55 opacity-90" />

                {/* Cursor-Reactive Glass Specular Reflection */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-65 transition-opacity duration-300 group-hover:opacity-90"
                  style={{
                    background: `radial-gradient(circle at ${specularX}% ${specularY}%, rgba(243, 240, 232, 0.14) 0%, rgba(182, 154, 103, 0.07) 26%, transparent 60%)`,
                  }}
                />
              </div>
            </div>

            {/* Plane 4 (Floating Exhibit Telemetry & Engraved Plaque) */}
            <div className="hero-plane-plaque pointer-events-none absolute inset-x-3 top-3 sm:inset-x-4 sm:top-4 p-3.5 pr-20 sm:pr-22 flex items-center justify-between gap-2 border-b border-[#F3F0E8]/12 bg-[#171A18]/75 backdrop-blur-sm">
              <span className="font-mono text-[10px] tracking-[0.18em] text-[#B69A67] font-bold">
                EXHIBIT {featuredProduct.index} // {featuredProduct.sku}
              </span>
              <span className="font-mono text-[10px] tracking-[0.14em] text-[#C6D0BE]">
                {featuredProduct.edition}
              </span>
            </div>

            <div className="hero-plane-plaque pointer-events-none absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4 p-4 sm:p-5 bg-[#171A18]/90 backdrop-blur-md border border-[#F3F0E8]/15 flex items-end justify-between gap-4">
              <div>
                <p className="font-serif-editorial italic text-sm sm:text-base text-[#C6D0BE]">
                  {featuredProduct.subtitle}
                </p>
                <h2 className="font-display font-bold text-xl sm:text-2xl tracking-[-0.03em] text-[#F3F0E8] mt-0.5">
                  {featuredProduct.name}
                </h2>
              </div>
              <div className="text-right shrink-0">
                <div className="font-mono text-sm sm:text-base font-bold text-[#B69A67]">
                  ${featuredProduct.price.toLocaleString()}
                </div>
                <div className="font-mono text-[10px] tracking-[0.14em] text-[#AAA99F] mt-0.5">
                  VIEW EXHIBIT →
                </div>
              </div>
            </div>

            {/* Plane 5 (Rotating Brass Gallery Seal) */}
            <div className="hero-plane-seal pointer-events-none absolute -top-4 right-3 w-16 h-16 sm:-top-6 sm:-right-6 sm:w-24 sm:h-24 z-30">
              <svg
                viewBox="0 0 120 120"
                className="w-full h-full animate-spin-slow drop-shadow-[0_10px_24px_rgba(0,0,0,0.65)]"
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
                  strokeOpacity="0.75"
                  strokeWidth="1.2"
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

            {/* Plane 5B (Desktop/Tablet Companion Pedestal Plaque) */}
            <button
              type="button"
              onClick={() => onInspectProduct(secondaryProduct)}
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      transform: `translate3d(${mousePos.x * -10}px, ${
                        mousePos.y * -8
                      }px, 76px)`,
                    }
              }
              className="hidden sm:flex items-center gap-3.5 absolute -bottom-7 -left-3 lg:-left-7 z-30 bg-[#F3F0E8] text-[#171A18] border border-[#171A18]/30 hover:border-[#B69A67] p-2.5 pr-4 shadow-[0_24px_50px_rgba(0,0,0,0.55)] transition-colors duration-200 hover:bg-[#EAE5DA] cursor-pointer text-left"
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

          {/* Mobile Companion Exhibit Plaque (cleanly stacked without overlap) */}
          <button
            type="button"
            onClick={() => onInspectProduct(secondaryProduct)}
            className="mt-7 w-full max-w-[390px] flex sm:hidden items-center justify-between gap-3 bg-[#F3F0E8] text-[#171A18] border border-[#171A18]/25 p-2.5 pr-4 shadow-[0_16px_34px_rgba(0,0,0,0.45)] active:bg-[#EAE5DA] cursor-pointer text-left"
          >
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={secondaryProduct.image}
                alt={secondaryProduct.name}
                className="w-12 h-12 object-cover border border-[#171A18]/20 shrink-0"
              />
              <div className="min-w-0">
                <div className="font-mono text-[10px] tracking-[0.12em] text-[#57564F]">
                  EXHIBIT {secondaryProduct.index} // {secondaryProduct.sku}
                </div>
                <div className="font-display font-bold text-sm tracking-[-0.02em] truncate">
                  {secondaryProduct.name}
                </div>
              </div>
            </div>
            <div className="font-mono text-xs font-bold text-[#173D32] shrink-0">
              ${secondaryProduct.price.toLocaleString()} →
            </div>
          </button>
        </div>
      </div>

      {/* Bottom Scroll & Exhibition Telemetry */}
      <div className="max-w-[1440px] w-full mx-auto flex items-center justify-between pt-3.5 relative z-10">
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
          <span className="text-[#C6D0BE]">[ 12 EXHIBITS ARCHIVED ]</span>
        </div>
      </div>
    </section>
  );
};
