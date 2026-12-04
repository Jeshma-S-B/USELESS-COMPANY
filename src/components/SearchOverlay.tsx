import React, { useEffect, useRef, useState } from 'react';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { Product } from '../data/products';
import { formatProductPrice } from '../data/mysteryBox';
import { useDialogA11y } from '../hooks/useDialogA11y';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

const QUICK_TERMS = ['NOTHING', 'TITANIUM', 'CASHMERE', '0 dB', 'H2O'];

const SUBSCRIPT_MAP: Record<string, string> = {
  '₀': '0',
  '₁': '1',
  '₂': '2',
  '₃': '3',
  '₄': '4',
  '₅': '5',
  '₆': '6',
  '₇': '7',
  '₈': '8',
  '₉': '9',
};

function normalizeSearchText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[₀-₉]/g, (ch) => SUBSCRIPT_MAP[ch] ?? ch);
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  isOpen,
  onClose,
  products,
  onSelectProduct,
}) => {
  const [query, setQuery] = useState('');
  const overlayRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useDialogA11y(isOpen, onClose, overlayRef, inputRef);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const q = normalizeSearchText(query.trim());
  const matches = q
    ? products.filter(
        (p) =>
          normalizeSearchText(p.name).includes(q) ||
          normalizeSearchText(p.subtitle).includes(q) ||
          normalizeSearchText(p.sku).includes(q) ||
          normalizeSearchText(p.category).includes(q) ||
          normalizeSearchText(p.shortPitch).includes(q)
      )
    : products;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search useless archive"
      className="fixed inset-0 z-[85] bg-[#171A18]/96 backdrop-blur-md text-[#F3F0E8] p-5 sm:p-10 overflow-y-auto swiss-grid-dark"
      onClick={onClose}
    >
      <div
        ref={overlayRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="max-w-4xl mx-auto pt-4 sm:pt-12"
      >
        <div className="flex items-center justify-between pb-4 border-b border-[#F3F0E8]/15">
          <span className="font-mono text-[11px] tracking-[0.2em] text-[#B69A67]">
            ARCHIVE SEARCH // FIND SOMETHING POINTLESS
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-2 border border-[#F3F0E8]/22 hover:bg-[#B69A67] hover:text-[#171A18] hover:border-[#B69A67] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative mt-6">
          <Search className="w-5 h-5 sm:w-6 sm:h-6 text-[#B69A67] absolute left-0 top-1/2 -translate-y-1/2" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 'nothing', 'brick', 'sock', 'H2O'..."
            aria-label="Search products"
            className="w-full bg-transparent border-b-2 border-[#F3F0E8]/25 focus:border-[#B69A67] pl-9 sm:pl-10 pr-10 py-4 font-display font-bold text-xl sm:text-4xl tracking-[-0.03em] text-[#F3F0E8] placeholder:text-[#AAA99F] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              aria-label="Clear search query"
              className="absolute right-0 top-1/2 -translate-y-1/2 p-1.5 text-[#AAA99F] hover:text-[#B69A67] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Quick Keywords + Result Count */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#AAA99F]">
              TRY:
            </span>
            {QUICK_TERMS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="font-mono text-[10px] tracking-[0.14em] px-2.5 py-1 border border-[#F3F0E8]/18 bg-[#1E221F] text-[#F3F0E8]/85 hover:border-[#B69A67] hover:text-[#B69A67] transition-colors cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>
          <span className="font-mono text-[10px] tracking-[0.16em] text-[#AAA99F]">
            [ {matches.length} {matches.length === 1 ? 'OBJECT' : 'OBJECTS'} ]
          </span>
        </div>

        {/* Results */}
        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {matches.length === 0 ? (
            <div className="col-span-full border border-[#F3F0E8]/15 bg-[#1E221F] p-8 text-center font-mono text-xs text-[#AAA99F] space-y-3">
              <p>
                NOTHING FOUND FOR &ldquo;{query}&rdquo;. IRONICALLY, WE DO SELL
                PURE NOTHING™.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  inputRef.current?.focus();
                }}
                className="inline-block border border-[#B69A67]/60 text-[#B69A67] px-4 py-2 text-[10px] tracking-[0.16em] hover:bg-[#B69A67] hover:text-[#171A18] transition-colors cursor-pointer"
              >
                CLEAR SEARCH
              </button>
            </div>
          ) : (
            matches.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => {
                  onClose();
                  onSelectProduct(product);
                }}
                className="group flex items-center gap-4 border border-[#F3F0E8]/15 hover:border-[#B69A67] bg-[#1E221F] p-3 text-left transition-colors cursor-pointer"
              >
                <div className="w-16 h-16 flex items-center justify-center bg-[#141715] border border-[#F3F0E8]/15 shrink-0">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="max-w-[85%] max-h-[85%] w-auto h-auto object-contain"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-mono text-[10px] tracking-[0.14em] text-[#B69A67]">
                    {product.sku} // {product.category}
                  </div>
                  <div className="font-display font-bold text-lg truncate">
                    {product.name}
                  </div>
                  <div className="font-mono text-xs text-[#AAA99F]">
                    {formatProductPrice(product)}
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#AAA99F] group-hover:text-[#B69A67] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
