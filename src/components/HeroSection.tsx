import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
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

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMousePos({ x: normX, y: normY });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen bg-[#111511] text-[#F4F1E8] swiss-grid-dark overflow-hidden flex flex-col justify-between pt-24 pb-8 px-5 sm:px-8 lg:px-12"
    >
      {/* Decorative Acid Lime Radial Glow + Architectural Crosshairs */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full opacity-[0.09] blur-[110px]"
        style={{ backgroundColor: '#B8F542' }}
      />
      <div className="pointer-events-none absolute top-28 left-8 hidden xl:block font-mono text-[10px] tracking-[0.2em] text-[#777777] rotate-90 origin-top-left">
        SYS.REF // 00-USELESS-EDITION
      </div>

      {/* Top Editorial Telemetry Bar */}
      <div className="max-w-[1440px] w-full mx-auto flex flex-wrap items-center justify-between gap-3 border-y border-[#F4F1E8]/15 py-3 font-mono text-[10px] sm:text-[11px] tracking-[0.16em] text-[#777777] animate-reveal-1">
        <div className="flex items-center gap-3">
          <span className="inline-block w-2 h-2 bg-[#B8F542] animate-pulse" />
          <span className="text-[#F4F1E8]">THE WORLD&apos;S MOST USELESS COMPANY</span>
        </div>
        <div className="hidden md:block">
          47.3769° N, 8.5417° E — ZÜRICH / NOWHERE
        </div>
        <div className="flex items-center gap-4">
          <span>UTILITY: 0.00%</span>
          <span className="text-[#B8F542] font-bold">WE SELL NOTHING YOU NEED.</span>
        </div>
      </div>

      {/* Main Asymmetrical Hero Grid */}
      <div className="max-w-[1440px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center my-auto py-8 lg:py-10">
        {/* Left: Massive Swiss Typography + Copy + CTAs */}
        <div className="lg:col-span-7 relative z-10 flex flex-col">
          <div className="inline-flex items-center gap-2 self-start border border-[#B8F542]/40 bg-[#B8F542]/10 px-3 py-1 mb-6 animate-reveal-1">
            <Sparkles className="w-3.5 h-3.5 text-[#B8F542]" />
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#B8F542] uppercase">
              ARCHIVE SEASON 2026 // NON-ESSENTIAL OBJECTS
            </span>
          </div>

          <h1 className="font-display font-bold uppercase tracking-[-0.05em] leading-[0.86] text-[clamp(3.3rem,8.4vw,8.2rem)] animate-reveal-2">
            <span className="block text-[#F4F1E8]">BUY NOTHING.</span>
            <span className="block text-[#B8F542] relative">
              NEED EVERYTHING.
              <span className="hidden sm:inline-block align-top ml-3 font-mono text-xs tracking-[0.18em] text-[#777777] font-normal">
                (™)
              </span>
            </span>
          </h1>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start animate-reveal-3">
            <div className="sm:col-span-8">
              <p className="text-[#F4F1E8]/80 text-base sm:text-lg leading-relaxed max-w-xl font-normal">
                Welcome to the future of unnecessary luxury. Discover products
                you never needed, but suddenly cannot live without.
              </p>
            </div>
            <div className="sm:col-span-4 border-l border-[#F4F1E8]/20 pl-4 font-mono text-[10px] tracking-[0.14em] text-[#777777] space-y-1">
              <div className="text-[#F4F1E8]">STATUS: AVAILABLE</div>
              <div>PURPOSE: NONE FOUND</div>
              <div className="text-[#B8F542]">DESIRE: ELEVATED</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4 animate-reveal-4">
            <button
              type="button"
              onClick={() => scrollToSection('collection')}
              className="group relative inline-flex items-center gap-3 bg-[#B8F542] text-[#111511] font-mono font-bold text-xs tracking-[0.16em] uppercase px-7 py-4 transition-all duration-300 hover:bg-[#F4F1E8] cursor-pointer"
            >
              <span>EXPLORE THE USELESS</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('philosophy')}
              className="group inline-flex items-center gap-3 border border-[#F4F1E8]/35 text-[#F4F1E8] font-mono text-xs tracking-[0.16em] uppercase px-7 py-4 transition-all duration-300 hover:border-[#B8F542] hover:text-[#B8F542] cursor-pointer"
            >
              <span>DISCOVER OUR PHILOSOPHY</span>
            </button>
          </div>
        </div>

        {/* Right: 3D-Inspired Floating Product Composition */}
        <div className="lg:col-span-5 relative flex items-center justify-center animate-reveal-3">
          <div
            className="relative w-full max-w-[490px] aspect-[4/4.6] transition-transform duration-300 ease-out"
            style={{
              transform: `perspective(1200px) rotateY(${mousePos.x * 6}deg) rotateX(${
                -mousePos.y * 6
              }deg)`,
            }}
          >
            {/* Architectural Lime Frame Accent */}
            <div className="absolute -inset-3 border border-[#B8F542]/30 pointer-events-none" />
            <div className="absolute -top-3 -left-3 w-5 h-5 border-t-2 border-l-2 border-[#B8F542]" />
            <div className="absolute -bottom-3 -right-3 w-5 h-5 border-b-2 border-r-2 border-[#B8F542]" />

            {/* Rotating Circular Seal */}
            <div className="absolute -top-9 -right-5 sm:-right-9 z-30 w-24 h-24 sm:w-28 sm:h-28 pointer-events-none">
              <svg viewBox="0 0 120 120" className="w-full h-full animate-spin-slow">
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
                  fill="#111511"
                  stroke="#B8F542"
                  strokeWidth="1"
                />
                <text
                  fill="#B8F542"
                  fontSize="8.3"
                  fontFamily="Space Mono, monospace"
                  letterSpacing="2.2"
                >
                  <textPath href="#useless-seal-path">
                    CERTIFIED USELESS • 0.00% UTILITY •
                  </textPath>
                </text>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center font-mono text-[10px] font-bold text-[#F4F1E8]">
                0%
              </div>
            </div>

            {/* Primary Floating Product Frame */}
            <div
              onClick={() => onInspectProduct(featuredProduct)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  onInspectProduct(featuredProduct);
                }
              }}
              className="group relative w-full h-full bg-[#181D18] border border-[#F4F1E8]/20 overflow-hidden cursor-pointer shadow-[0_30px_80px_rgba(0,0,0,0.7)]"
            >
              <img
                src={featuredProduct.image}
                alt={featuredProduct.name}
                className="w-full h-full object-cover animate-float-slow transition-transform duration-700 group-hover:scale-105"
              />

              {/* Subtle Overlay Telemetry */}
              <div className="absolute inset-x-0 top-0 p-4 flex items-center justify-between bg-gradient-to-b from-[#111511]/85 to-transparent">
                <span className="font-mono text-[10px] tracking-[0.18em] text-[#B8F542]">
                  {featuredProduct.sku} // HERO OBJECT
                </span>
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#F4F1E8]/80">
                  X:{Math.round(mousePos.x * 50)} Y:{Math.round(mousePos.y * 50)}
                </span>
              </div>

              {/* Bottom Caption Plate */}
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#111511] via-[#111511]/90 to-transparent flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.18em] text-[#777777]">
                    {featuredProduct.subtitle}
                  </p>
                  <h2 className="font-display font-bold text-2xl tracking-[-0.03em] text-[#F4F1E8] mt-0.5">
                    {featuredProduct.name}
                  </h2>
                </div>
                <div className="text-right">
                  <div className="font-mono text-sm font-bold text-[#B8F542]">
                    ${featuredProduct.price.toLocaleString()}
                  </div>
                  <div className="font-mono text-[9px] tracking-[0.16em] text-[#F4F1E8]/70 group-hover:text-[#B8F542] transition-colors">
                    INSPECT OBJECT →
                  </div>
                </div>
              </div>
            </div>

            {/* Secondary Floating Mini-Card */}
            <button
              type="button"
              onClick={() => onInspectProduct(secondaryProduct)}
              style={{
                transform: `translate3d(${mousePos.x * -14}px, ${
                  mousePos.y * -14
                }px, 30px)`,
              }}
              className="hidden sm:flex items-center gap-3 absolute -bottom-7 -left-10 z-20 bg-[#F4F1E8] text-[#111511] border border-[#111511] p-2.5 pr-4 shadow-[8px_8px_0px_#B8F542] transition-transform duration-200 hover:bg-[#B8F542] cursor-pointer text-left"
            >
              <img
                src={secondaryProduct.image}
                alt={secondaryProduct.name}
                className="w-14 h-14 object-cover border border-[#111511]/20"
              />
              <div>
                <div className="font-mono text-[9px] tracking-[0.16em] text-[#777777]">
                  ALSO USELESS // {secondaryProduct.sku}
                </div>
                <div className="font-display font-bold text-sm tracking-[-0.02em]">
                  {secondaryProduct.name}
                </div>
                <div className="font-mono text-xs font-bold mt-0.5">
                  ${secondaryProduct.price}
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="max-w-[1440px] w-full mx-auto flex items-center justify-between pt-4 border-t border-[#F4F1E8]/10">
        <button
          type="button"
          onClick={() => scrollToSection('collection')}
          className="group flex items-center gap-3 font-mono text-[10px] sm:text-[11px] tracking-[0.22em] text-[#F4F1E8]/70 hover:text-[#B8F542] transition-colors cursor-pointer"
        >
          <span className="flex items-center justify-center w-7 h-7 border border-[#F4F1E8]/25 group-hover:border-[#B8F542] transition-colors">
            <ArrowDown className="w-3.5 h-3.5 animate-bounce text-[#B8F542]" />
          </span>
          <span>SCROLL TO WASTE YOUR TIME</span>
        </button>

        <div className="hidden sm:flex items-center gap-6 font-mono text-[10px] tracking-[0.16em] text-[#777777]">
          <span>NO REFUNDS ON REALIZATION</span>
          <span className="text-[#B8F542]">[ 06 OBJECTS ARCHIVED ]</span>
        </div>
      </div>
    </section>
  );
};

