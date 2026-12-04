import React, { useState } from 'react';
import { Plus, Eye, ArrowUpRight, Check } from 'lucide-react';
import { Product } from '../data/products';

interface CollectionSectionProps {
  products: Product[];
  onInspectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

const CATEGORIES = [
  'ALL',
  'OBJECTS',
  'APPAREL',
  'ACOUSTICS',
  'CONSUMABLES',
] as const;

export const CollectionSection: React.FC<CollectionSectionProps> = ({
  products,
  onInspectProduct,
  onAddToCart,
}) => {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>('ALL');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const filteredProducts =
    selectedCategory === 'ALL'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const handleQuickAdd = (product: Product) => {
    onAddToCart(product);
    setRecentlyAddedId(product.id);
    setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === product.id ? null : prev));
    }, 1100);
  };

  return (
    <section
      id="collection"
      className="relative bg-[#F4F1E8] text-[#111511] swiss-grid-light py-24 sm:py-32 px-5 sm:px-8 lg:px-12 border-b border-[#111511]"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Section Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#111511]">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-[#777777] mb-4">
              <span className="inline-block w-2.5 h-2.5 bg-[#111511]" />
              <span>ARCHIVE 01 // THE COLLECTION</span>
            </div>
            <h2 className="font-display font-bold uppercase tracking-[-0.045em] leading-[0.88] text-[clamp(2.8rem,6.5vw,5.8rem)]">
              UNNECESSARY
              <br />
              <span className="inline-block bg-[#111511] text-[#B8F542] px-3 py-1 mt-1">
                MASTERPIECES.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-6 lg:border-l lg:border-[#111511]/20 lg:pl-8">
            <p className="text-[#111511]/80 text-base sm:text-lg leading-relaxed">
              Every object in our permanent collection has passed rigorous Swiss
              quality control to verify that it solves{' '}
              <span className="font-semibold underline decoration-[#B8F542] decoration-2 underline-offset-4">
                zero real-world problems
              </span>
              .
            </p>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`font-mono text-[10px] tracking-[0.16em] uppercase px-3.5 py-2 border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#111511] text-[#B8F542] border-[#111511]'
                        : 'bg-transparent text-[#111511] border-[#111511]/30 hover:border-[#111511]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Asymmetrical Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 border-l border-[#111511]/15">
          {filteredProducts.map((product, idx) => {
            // Asymmetrical layout pattern when viewing ALL
            const isHeroSpan =
              selectedCategory === 'ALL' && (idx === 0 || idx === 4);
            const colSpanClass = isHeroSpan
              ? 'md:col-span-8'
              : 'md:col-span-4';

            const isAdded = recentlyAddedId === product.id;

            return (
              <article
                key={product.id}
                className={`${colSpanClass} group border-r border-b border-[#111511]/20 bg-[#F4F1E8] flex flex-col justify-between transition-colors duration-300 hover:bg-[#ECE8DC]`}
              >
                {/* Top Card Telemetry */}
                <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#111511]/15 font-mono text-[10px] tracking-[0.16em]">
                  <div className="flex items-center gap-2.5">
                    <span className="font-bold text-[#111511]">
                      {product.index}
                    </span>
                    <span className="text-[#777777]">// {product.sku}</span>
                  </div>
                  <span className="bg-[#111511] text-[#B8F542] px-2 py-0.5 text-[9px] font-bold">
                    UTILITY {product.usefulnessScore}
                  </span>
                </div>

                {/* Large Product Photography */}
                <div
                  onClick={() => onInspectProduct(product)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      onInspectProduct(product);
                    }
                  }}
                  className={`relative overflow-hidden cursor-pointer ${
                    isHeroSpan ? 'aspect-[16/10]' : 'aspect-[4/4.3]'
                  } bg-[#111511]`}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Edition Stamp */}
                  <div className="absolute top-3 left-3 bg-[#F4F1E8]/95 text-[#111511] border border-[#111511] px-2.5 py-1 font-mono text-[9px] tracking-[0.16em]">
                    {product.edition}
                  </div>

                  {/* Quick Inspect Hover Overlay */}
                  <div className="absolute inset-0 bg-[#111511]/0 group-hover:bg-[#111511]/25 transition-colors duration-300 flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 inline-flex items-center gap-2 bg-[#B8F542] text-[#111511] font-mono font-bold text-[10px] tracking-[0.18em] px-4 py-2.5 border border-[#111511] shadow-[4px_4px_0px_#111511]">
                      <Eye className="w-3.5 h-3.5" />
                      INSPECT DOSSIER
                    </span>
                  </div>
                </div>

                {/* Product Information */}
                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-5">
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display font-bold text-2xl sm:text-[1.7rem] tracking-[-0.03em] leading-tight">
                        {product.name}
                      </h3>
                      <span className="font-mono font-bold text-lg text-[#111511] shrink-0">
                        ${product.price.toLocaleString()}
                      </span>
                    </div>
                    <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#777777] mt-1">
                      {product.subtitle}
                    </p>
                    <p className="mt-3 text-sm text-[#111511]/80 leading-relaxed">
                      {product.shortPitch}
                    </p>
                  </div>

                  {/* Action Row */}
                  <div className="flex items-center gap-2.5 pt-3 border-t border-[#111511]/15">
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(product)}
                      className={`flex-1 inline-flex items-center justify-center gap-2 font-mono font-bold text-[11px] tracking-[0.15em] uppercase py-3 px-4 border border-[#111511] transition-all duration-200 cursor-pointer ${
                        isAdded
                          ? 'bg-[#B8F542] text-[#111511]'
                          : 'bg-[#111511] text-[#F4F1E8] hover:bg-[#B8F542] hover:text-[#111511]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>ADDED TO BAG</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>ACQUIRE USELESSNESS</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onInspectProduct(product)}
                      aria-label={`Inspect ${product.name}`}
                      className="p-3 border border-[#111511]/30 hover:border-[#111511] hover:bg-[#B8F542] text-[#111511] transition-colors cursor-pointer"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

