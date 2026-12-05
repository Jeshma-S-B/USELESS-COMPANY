import React, { useState } from 'react';
import { Plus, Eye, ArrowUpRight, Check } from 'lucide-react';
import { Product } from '../data/products';
import { formatProductPrice } from '../data/mysteryBox';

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

interface ExhibitTheme {
  cardBg: string;
  hoverBg: string;
  matBg: string;
  border: string;
  titleColor: string;
  mutedColor: string;
  bodyColor: string;
  priceColor: string;
  badgeClass: string;
  plaqueLabel: string;
  isDark: boolean;
}

const EXHIBIT_THEMES: Record<string, ExhibitTheme> = {
  'pure-nothing': {
    cardBg: 'bg-[#171A18]',
    hoverBg: 'hover:bg-[#1C201D]',
    matBg: 'bg-[#1E221F]',
    border: 'border-[#F3F0E8]/15',
    titleColor: 'text-[#F3F0E8]',
    mutedColor: 'text-[#AAA99F]',
    bodyColor: 'text-[#F3F0E8]/80',
    priceColor: 'text-[#B69A67]',
    badgeClass: 'bg-[#B69A67] text-[#171A18]',
    plaqueLabel: 'ROOM I // VACUUM VITRINE',
    isDark: true,
  },
  'monolith-brick': {
    cardBg: 'bg-[#EAE5DA]',
    hoverBg: 'hover:bg-[#E4DED1]',
    matBg: 'bg-[#F3F0E8]',
    border: 'border-[#171A18]/20',
    titleColor: 'text-[#171A18]',
    mutedColor: 'text-[#57564F]',
    bodyColor: 'text-[#171A18]/85',
    priceColor: 'text-[#173D32]',
    badgeClass: 'bg-[#173D32] text-[#F3F0E8]',
    plaqueLabel: 'ROOM II // TITANIUM MASS',
    isDark: false,
  },
  'blind-vision': {
    cardBg: 'bg-[#E1E6DC]',
    hoverBg: 'hover:bg-[#D8DFD2]',
    matBg: 'bg-[#F3F0E8]',
    border: 'border-[#171A18]/20',
    titleColor: 'text-[#171A18]',
    mutedColor: 'text-[#4B4D46]',
    bodyColor: 'text-[#171A18]/85',
    priceColor: 'text-[#173D32]',
    badgeClass: 'bg-[#171A18] text-[#F3F0E8]',
    plaqueLabel: 'ROOM III // OPTICAL ZERO',
    isDark: false,
  },
  'solo-sock': {
    cardBg: 'bg-[#F3F0E8]',
    hoverBg: 'hover:bg-[#EAE5DA]',
    matBg: 'bg-[#EAE5DA]',
    border: 'border-[#171A18]/20',
    titleColor: 'text-[#171A18]',
    mutedColor: 'text-[#57564F]',
    bodyColor: 'text-[#171A18]/85',
    priceColor: 'text-[#173D32]',
    badgeClass: 'bg-[#B69A67] text-[#171A18]',
    plaqueLabel: 'ROOM IV // TEXTILE ASYMMETRY',
    isDark: false,
  },
  'mute-speaker': {
    cardBg: 'bg-[#173D32]',
    hoverBg: 'hover:bg-[#1B463A]',
    matBg: 'bg-[#123027]',
    border: 'border-[#F3F0E8]/18',
    titleColor: 'text-[#F3F0E8]',
    mutedColor: 'text-[#C6D0BE]',
    bodyColor: 'text-[#F3F0E8]/85',
    priceColor: 'text-[#F3F0E8]',
    badgeClass: 'bg-[#F3F0E8] text-[#171A18]',
    plaqueLabel: 'ROOM V // SILENT ACOUSTICS',
    isDark: true,
  },
  'pre-melted-ice': {
    cardBg: 'bg-[#EAE5DA]',
    hoverBg: 'hover:bg-[#E2DDD0]',
    matBg: 'bg-[#DCE2D7]',
    border: 'border-[#171A18]/20',
    titleColor: 'text-[#171A18]',
    mutedColor: 'text-[#57564F]',
    bodyColor: 'text-[#171A18]/85',
    priceColor: 'text-[#173D32]',
    badgeClass: 'bg-[#173D32] text-[#F3F0E8]',
    plaqueLabel: 'ROOM VI // PHASE TRANSITION',
    isDark: false,
  },
  'void-cube': {
    cardBg: 'bg-[#171A18]',
    hoverBg: 'hover:bg-[#1C201D]',
    matBg: 'bg-[#1E221F]',
    border: 'border-[#F3F0E8]/15',
    titleColor: 'text-[#F3F0E8]',
    mutedColor: 'text-[#AAA99F]',
    bodyColor: 'text-[#F3F0E8]/80',
    priceColor: 'text-[#B69A67]',
    badgeClass: 'bg-[#B69A67] text-[#171A18]',
    plaqueLabel: 'ROOM VII // WELDED VACUUM',
    isDark: true,
  },
  'one-glove': {
    cardBg: 'bg-[#F3F0E8]',
    hoverBg: 'hover:bg-[#EAE5DA]',
    matBg: 'bg-[#EAE5DA]',
    border: 'border-[#171A18]/20',
    titleColor: 'text-[#171A18]',
    mutedColor: 'text-[#57564F]',
    bodyColor: 'text-[#171A18]/85',
    priceColor: 'text-[#173D32]',
    badgeClass: 'bg-[#B69A67] text-[#171A18]',
    plaqueLabel: 'ROOM VIII // ALPINE ASYMMETRY',
    isDark: false,
  },
  'timeless-00': {
    cardBg: 'bg-[#1B1F1C]',
    hoverBg: 'hover:bg-[#202521]',
    matBg: 'bg-[#141715]',
    border: 'border-[#F3F0E8]/16',
    titleColor: 'text-[#F3F0E8]',
    mutedColor: 'text-[#C6D0BE]',
    bodyColor: 'text-[#F3F0E8]/82',
    priceColor: 'text-[#B69A67]',
    badgeClass: 'bg-[#F3F0E8] text-[#171A18]',
    plaqueLabel: 'ROOM IX // ZERO CHRONOMETRY',
    isDark: true,
  },
  'silence-box': {
    cardBg: 'bg-[#173D32]',
    hoverBg: 'hover:bg-[#1B463A]',
    matBg: 'bg-[#123027]',
    border: 'border-[#F3F0E8]/18',
    titleColor: 'text-[#F3F0E8]',
    mutedColor: 'text-[#C6D0BE]',
    bodyColor: 'text-[#F3F0E8]/85',
    priceColor: 'text-[#F3F0E8]',
    badgeClass: 'bg-[#B69A67] text-[#171A18]',
    plaqueLabel: 'ROOM X // ANECHOIC CHAMBER',
    isDark: true,
  },
  'air-reserve': {
    cardBg: 'bg-[#E1E6DC]',
    hoverBg: 'hover:bg-[#D8DFD2]',
    matBg: 'bg-[#F3F0E8]',
    border: 'border-[#171A18]/20',
    titleColor: 'text-[#171A18]',
    mutedColor: 'text-[#4B4D46]',
    bodyColor: 'text-[#171A18]/85',
    priceColor: 'text-[#173D32]',
    badgeClass: 'bg-[#173D32] text-[#F3F0E8]',
    plaqueLabel: 'ROOM XI // ATMOSPHERIC VINTAGE',
    isDark: false,
  },
  'final-pixel': {
    cardBg: 'bg-[#EAE5DA]',
    hoverBg: 'hover:bg-[#E2DDD0]',
    matBg: 'bg-[#F3F0E8]',
    border: 'border-[#171A18]/20',
    titleColor: 'text-[#171A18]',
    mutedColor: 'text-[#57564F]',
    bodyColor: 'text-[#171A18]/85',
    priceColor: 'text-[#173D32]',
    badgeClass: 'bg-[#171A18] text-[#F3F0E8]',
    plaqueLabel: 'ROOM XII // 1×1 MONOLITH',
    isDark: false,
  },
};

const DEFAULT_LIGHT_THEME: ExhibitTheme = {
  ...EXHIBIT_THEMES['solo-sock'],
  plaqueLabel: 'ARCHIVE ROOM // UNCATALOGUED',
};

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

  const getCategoryCount = (cat: (typeof CATEGORIES)[number]) =>
    cat === 'ALL'
      ? products.length
      : products.filter((p) => p.category === cat).length;

  const handleQuickAdd = (product: Product) => {
    onAddToCart(product);
    setRecentlyAddedId(product.id);
    setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === product.id ? null : prev));
    }, 1100);
  };

  const isSingleResult =
    selectedCategory !== 'ALL' && filteredProducts.length === 1;

  return (
    <section
      id="collection"
      className="scroll-mt-20 relative bg-[#F3F0E8] text-[#171A18] swiss-grid-light py-24 sm:py-32 px-5 sm:px-8 lg:px-12 border-b border-[#171A18]/20"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Exhibition Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#171A18]/20">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-[#57564F] mb-4">
              <span className="inline-block w-2 h-2 bg-[#B69A67]" />
              <span>EXHIBITION 01 // PERMANENT COLLECTION</span>
            </div>
            <h2 className="font-display font-bold uppercase tracking-[-0.045em] leading-[0.88] text-[clamp(2.5rem,6vw,5.4rem)]">
              RARE EXHIBITS
              <br />
              <span className="font-serif-editorial italic font-normal lowercase tracking-[-0.02em] text-[#173D32] pr-3">
                of zero
              </span>
              <span className="inline-block bg-[#171A18] text-[#F3F0E8] px-3.5 py-1 mt-1">
                UTILITY.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-6 lg:border-l lg:border-[#171A18]/18 lg:pl-8">
            <p className="text-[#171A18]/85 text-base sm:text-lg leading-relaxed">
              Each piece is presented as an individual museum artifact—audited
              under Swiss tolerances to confirm it resolves{' '}
              <span className="font-semibold underline decoration-[#B69A67] decoration-2 underline-offset-4">
                zero real-world problems
              </span>
              .
            </p>

            {/* Filter Tabs */}
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Product categories"
            >
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                const count = getCategoryCount(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] uppercase px-3.5 py-2 border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#171A18] text-[#F3F0E8] border-[#171A18]'
                        : 'bg-[#F3F0E8]/90 text-[#171A18] border-[#171A18]/25 hover:border-[#173D32] hover:text-[#173D32]'
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`text-[10px] ${
                        active ? 'text-[#B69A67]' : 'text-[#57564F]'
                      }`}
                    >
                      [{count}]
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Curated Museum Exhibit Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 border-l border-[#171A18]/20">
          {filteredProducts.map((product, idx) => {
            const theme = EXHIBIT_THEMES[product.id] ?? DEFAULT_LIGHT_THEME;

            let colSpanClass = 'md:col-span-1 lg:col-span-6';
            let isWideDesktopCard = false;

            if (selectedCategory === 'ALL') {
              if (idx === 0) {
                colSpanClass = 'md:col-span-1 lg:col-span-8';
                isWideDesktopCard = true;
              } else if (idx === 1 || idx === 2) {
                colSpanClass = 'md:col-span-1 lg:col-span-4';
              } else if (idx === 3) {
                colSpanClass = 'md:col-span-1 lg:col-span-8';
                isWideDesktopCard = true;
              } else if (
                idx === filteredProducts.length - 1 &&
                (filteredProducts.length - 4) % 2 === 1
              ) {
                colSpanClass = 'md:col-span-2 lg:col-span-12';
                isWideDesktopCard = true;
              } else {
                colSpanClass = 'md:col-span-1 lg:col-span-6';
              }
            } else if (filteredProducts.length === 1) {
              colSpanClass = 'md:col-span-2 lg:col-span-12';
            } else if (filteredProducts.length === 2) {
              colSpanClass = 'md:col-span-1 lg:col-span-6';
            } else if (filteredProducts.length === 3) {
              colSpanClass =
                idx === 2
                  ? 'md:col-span-2 lg:col-span-4'
                  : 'md:col-span-1 lg:col-span-4';
            } else if (
              filteredProducts.length % 2 === 1 &&
              idx === filteredProducts.length - 1
            ) {
              colSpanClass = 'md:col-span-2 lg:col-span-12';
              isWideDesktopCard = true;
            }

            const isAdded = recentlyAddedId === product.id;

            return (
              <article
                key={product.id}
                className={`${colSpanClass} ${theme.cardBg} ${theme.hoverBg} ${theme.titleColor} group border-r border-b border-[#171A18]/20 transition-colors duration-300 ${
                  isSingleResult
                    ? 'grid grid-cols-1 lg:grid-cols-12'
                    : 'flex flex-col justify-between'
                }`}
              >
                {/* Museum Exhibit Plaque Header */}
                <div
                  className={`flex items-center justify-between px-5 py-3.5 border-b ${theme.border} font-mono text-[10px] tracking-[0.16em] ${
                    isSingleResult ? 'lg:col-span-12' : ''
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className={`font-bold ${theme.priceColor}`}>
                      {product.index}
                    </span>
                    <span className={`truncate ${theme.mutedColor}`}>
                      // {theme.plaqueLabel}
                    </span>
                  </div>
                  <span
                    className={`${theme.badgeClass} px-2 py-0.5 text-[10px] font-bold shrink-0`}
                  >
                    UTILITY {product.usefulnessScore}
                  </span>
                </div>

                {/* Framed Museum Photography Mat */}
                <div
                  className={`p-3 sm:p-4 ${theme.matBg} border-b ${theme.border} ${
                    isSingleResult
                      ? 'lg:col-span-7 lg:border-b-0 lg:border-r'
                      : ''
                  }`}
                >
                  <div
                    onClick={() => onInspectProduct(product)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect ${product.name}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onInspectProduct(product);
                      }
                    }}
                    className={`relative overflow-hidden cursor-pointer flex items-center justify-center border ${theme.border} ${
                      product.surface === 'dark'
                        ? 'bg-[#141715]'
                        : 'bg-[#EAE5DA]'
                    } ${
                      isSingleResult
                        ? 'aspect-[16/10] lg:aspect-[16/11]'
                        : isWideDesktopCard
                          ? 'aspect-[4/3] lg:aspect-[16/9.5]'
                          : 'aspect-[4/3.7]'
                    }`}
                  >
                    <div className="w-full h-full flex items-center justify-center transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="max-w-[85%] max-h-[85%] w-auto h-auto object-contain shadow-[0_14px_34px_rgba(0,0,0,0.22)]"
                      />
                    </div>

                    <div
                      className={`pointer-events-none absolute inset-0 ${
                        product.surface === 'dark'
                          ? 'bg-gradient-to-t from-[#171A18]/30 via-transparent to-[#171A18]/10'
                          : 'bg-gradient-to-t from-[#171A18]/10 via-transparent to-transparent'
                      }`}
                    />

                    {/* Edition Label */}
                    <div className="absolute top-3 left-3 bg-[#171A18]/88 text-[#F3F0E8] border border-[#F3F0E8]/20 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em]">
                      {product.sku} · {product.edition}
                    </div>

                    {/* Hover Inspection Pill */}
                    <div className="absolute inset-0 bg-[#171A18]/0 group-hover:bg-[#171A18]/25 transition-colors duration-300 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 inline-flex items-center gap-2 bg-[#F3F0E8] text-[#171A18] font-mono font-bold text-[10px] tracking-[0.18em] px-4 py-2.5 border border-[#171A18]/30 shadow-[0_14px_30px_rgba(0,0,0,0.3)]">
                        <Eye className="w-3.5 h-3.5 text-[#173D32]" />
                        INSPECT EXHIBIT
                      </span>
                    </div>
                  </div>
                </div>

                {/* Exhibit Information & Actions */}
                <div
                  className={`p-5 sm:p-6 flex flex-col flex-1 justify-between gap-5 ${
                    isSingleResult ? 'lg:col-span-5 lg:p-8' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display font-bold text-xl sm:text-2xl tracking-[-0.03em] leading-tight">
                        {product.name}
                      </h3>
                      <span
                        className={`font-mono font-bold text-base sm:text-lg shrink-0 ${theme.priceColor}`}
                      >
                        {formatProductPrice(product)}
                      </span>
                    </div>
                    <p
                      className={`font-serif-editorial italic text-lg mt-0.5 ${theme.mutedColor}`}
                    >
                      {product.subtitle}
                    </p>
                    <p
                      className={`mt-3 text-sm leading-relaxed ${theme.bodyColor}`}
                    >
                      {isSingleResult
                        ? product.editorialDescription
                        : product.shortPitch}
                    </p>
                  </div>

                  {/* Action Row */}
                  <div
                    className={`flex items-center gap-2.5 pt-3.5 border-t ${theme.border}`}
                  >
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(product)}
                      className={`flex-1 inline-flex items-center justify-center gap-2 font-mono font-bold text-[10px] sm:text-[11px] tracking-[0.14em] uppercase py-3 px-4 border transition-colors duration-200 cursor-pointer ${
                        isAdded
                          ? 'bg-[#C6D0BE] text-[#171A18] border-[#C6D0BE]'
                          : theme.isDark
                            ? 'bg-[#B69A67] text-[#171A18] border-[#B69A67] hover:bg-[#F3F0E8] hover:border-[#F3F0E8]'
                            : 'bg-[#171A18] text-[#F3F0E8] border-[#171A18] hover:bg-[#173D32] hover:border-[#173D32]'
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
                      className={`p-3 border transition-colors cursor-pointer ${
                        theme.isDark
                          ? 'border-[#F3F0E8]/25 text-[#F3F0E8] hover:border-[#B69A67] hover:bg-[#B69A67] hover:text-[#171A18]'
                          : 'border-[#171A18]/25 text-[#171A18] hover:border-[#173D32] hover:bg-[#173D32] hover:text-[#F3F0E8]'
                      }`}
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
