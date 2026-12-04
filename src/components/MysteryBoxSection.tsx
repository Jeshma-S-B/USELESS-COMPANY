import React, { useState } from 'react';
import { Lock, Plus, Check, Eye, Sparkles } from 'lucide-react';
import { Product } from '../data/products';
import { MYSTERY_BOX_PRODUCT, formatProductPrice } from '../data/mysteryBox';

interface MysteryBoxSectionProps {
  onInspectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const MysteryBoxSection: React.FC<MysteryBoxSectionProps> = ({
  onInspectProduct,
  onAddToCart,
}) => {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(MYSTERY_BOX_PRODUCT);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1100);
  };

  return (
    <section
      id="mystery-box"
      className="scroll-mt-20 relative bg-[#EAE5DA] text-[#171A18] swiss-grid-light py-20 sm:py-28 px-5 sm:px-8 lg:px-12 border-b border-[#171A18]/20"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="border border-[#171A18]/25 bg-[#171A18] text-[#F3F0E8] shadow-[0_28px_72px_rgba(23,26,24,0.2)]">
          {/* Top Vault Telemetry Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-8 py-3.5 border-b border-[#F3F0E8]/14 font-mono text-[10px] tracking-[0.18em]">
            <div className="flex items-center gap-2.5">
              <Lock className="w-3.5 h-3.5 text-[#B69A67]" />
              <span className="text-[#C6D0BE]">
                SPECIAL ACQUISITION // CLASSIFIED BLIND VAULT
              </span>
            </div>
            <span className="bg-[#B69A67] text-[#171A18] px-2.5 py-0.5 font-bold">
              UTILITY {MYSTERY_BOX_PRODUCT.usefulnessScore}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Sealed Vault Artwork (Never reveals contents) */}
            <div className="lg:col-span-5 bg-[#121513] p-6 sm:p-8 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-[#F3F0E8]/14">
              <div
                onClick={() => onInspectProduct(MYSTERY_BOX_PRODUCT)}
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${MYSTERY_BOX_PRODUCT.name}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onInspectProduct(MYSTERY_BOX_PRODUCT);
                  }
                }}
                className="group relative w-full max-w-[360px] aspect-square border border-[#B69A67]/45 bg-[#171A18] flex items-center justify-center p-4 cursor-pointer transition-colors hover:border-[#B69A67]"
              >
                <div className="pointer-events-none absolute top-2 left-2 w-3 h-3 border-t border-l border-[#B69A67]" />
                <div className="pointer-events-none absolute bottom-2 right-2 w-3 h-3 border-b border-r border-[#B69A67]" />

                <img
                  src={MYSTERY_BOX_PRODUCT.image}
                  alt={MYSTERY_BOX_PRODUCT.name}
                  className="max-w-[85%] max-h-[85%] w-auto h-auto object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />

                <div className="absolute top-3 left-3 bg-[#171A18]/90 border border-[#F3F0E8]/20 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-[#B69A67]">
                  {MYSTERY_BOX_PRODUCT.sku} · SEALED
                </div>

                <div className="absolute inset-0 bg-[#171A18]/0 group-hover:bg-[#171A18]/25 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 inline-flex items-center gap-2 bg-[#F3F0E8] text-[#171A18] font-mono font-bold text-[10px] tracking-[0.16em] px-4 py-2 border border-[#171A18]/30">
                    <Eye className="w-3.5 h-3.5 text-[#173D32]" />
                    INSPECT VAULT
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Mystery Offer & Blind Tariff Details */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#B69A67] uppercase mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>SURPRISE ARCHIVE ALLOCATION</span>
                </div>

                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h2 className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.9] text-3xl sm:text-5xl text-[#F3F0E8]">
                    THE MYSTERY
                    <br />
                    <span className="font-serif-editorial italic font-normal lowercase tracking-[-0.02em] text-[#B69A67] pr-2">
                      nothing
                    </span>
                    BOX.
                  </h2>

                  <div className="text-left sm:text-right border border-[#B69A67]/50 bg-[#1E221F] px-4 py-2.5">
                    <div className="font-mono text-[9px] tracking-[0.16em] text-[#AAA99F]">
                      FIXED BLIND TARIFF
                    </div>
                    <div className="font-display font-bold text-3xl text-[#B69A67]">
                      {formatProductPrice(MYSTERY_BOX_PRODUCT)}
                    </div>
                  </div>
                </div>

                <p className="mt-5 text-[#F3F0E8]/82 text-sm sm:text-base leading-relaxed max-w-2xl">
                  {MYSTERY_BOX_PRODUCT.editorialDescription}
                </p>

                {/* Sealed Specs Grid */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 border border-[#F3F0E8]/15 bg-[#1E221F]/70 font-mono text-[11px]">
                  <div className="p-3.5 border-b sm:border-b-0 sm:border-r border-[#F3F0E8]/14">
                    <div className="text-[9px] tracking-[0.16em] text-[#AAA99F]">
                      CONTENTS
                    </div>
                    <div className="text-[#F3F0E8] font-bold mt-1">
                      1 RANDOM EXHIBIT
                    </div>
                  </div>
                  <div className="p-3.5 border-b sm:border-b-0 sm:border-r border-[#F3F0E8]/14">
                    <div className="text-[9px] tracking-[0.16em] text-[#AAA99F]">
                      SECRECY
                    </div>
                    <div className="text-[#C6D0BE] font-bold mt-1">
                      HIDDEN UNTIL CHECKOUT
                    </div>
                  </div>
                  <div className="p-3.5">
                    <div className="text-[9px] tracking-[0.16em] text-[#AAA99F]">
                      MULTI-BOX RULE
                    </div>
                    <div className="text-[#B69A67] font-bold mt-1">
                      INDEPENDENT DRAWS
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4 border-t border-[#F3F0E8]/14">
                <button
                  type="button"
                  onClick={handleAdd}
                  className={`flex-1 inline-flex items-center justify-center gap-2.5 font-mono font-bold text-xs tracking-[0.16em] uppercase py-4 px-6 border transition-colors cursor-pointer ${
                    added
                      ? 'bg-[#C6D0BE] text-[#171A18] border-[#C6D0BE]'
                      : 'bg-[#B69A67] text-[#171A18] border-[#B69A67] hover:bg-[#F3F0E8] hover:border-[#F3F0E8]'
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>MYSTERY BOX ADDED TO BAG</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      <span>
                        ACQUIRE MYSTERY BOX —{' '}
                        {formatProductPrice(MYSTERY_BOX_PRODUCT)}
                      </span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onInspectProduct(MYSTERY_BOX_PRODUCT)}
                  className="inline-flex items-center justify-center gap-2 border border-[#F3F0E8]/28 text-[#F3F0E8] hover:border-[#B69A67] hover:text-[#B69A67] font-mono text-xs tracking-[0.16em] uppercase py-4 px-6 transition-colors cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  <span>INSPECT DOSSIER</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
