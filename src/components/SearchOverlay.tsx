import React, { useEffect, useRef, useState } from 'react';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { Product } from '../data/products';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  isOpen,
  onClose,
  products,
  onSelectProduct,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();
  const matches = q
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.shortPitch.toLowerCase().includes(q)
      )
    : products;

  return (
    <div
      className="fixed inset-0 z-[85] bg-[#111511]/95 backdrop-blur-md text-[#F4F1E8] p-5 sm:p-10 overflow-y-auto"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-w-4xl mx-auto pt-8 sm:pt-14"
      >
        <div className="flex items-center justify-between pb-4 border-b border-[#F4F1E8]/20">
          <span className="font-mono text-[11px] tracking-[0.2em] text-[#B8F542]">
            ARCHIVE SEARCH // FIND SOMETHING POINTLESS
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-2 border border-[#F4F1E8]/25 hover:bg-[#B8F542] hover:text-[#111511] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative mt-6">
          <Search className="w-6 h-6 text-[#B8F542] absolute left-0 top-1/2 -translate-y-1/2" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search e.g. 'nothing', 'brick', 'sock', '0 dB'..."
            className="w-full bg-transparent border-b-2 border-[#F4F1E8]/30 focus:border-[#B8F542] pl-10 pr-4 py-4 font-display font-bold text-2xl sm:text-4xl tracking-[-0.03em] text-[#F4F1E8] placeholder:text-[#777777] focus:outline-none"
          />
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {matches.length === 0 ? (
            <div className="col-span-full border border-[#F4F1E8]/15 p-8 text-center font-mono text-xs text-[#777777]">
              NOTHING FOUND FOR &ldquo;{query}&rdquo;. IRONICALLY, WE DO SELL
              PURE NOTHING™ — CLEAR SEARCH TO VIEW IT.
            </div>
          ) : (
            matches.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => {
                  onSelectProduct(product);
                  onClose();
                }}
                className="group flex items-center gap-4 border border-[#F4F1E8]/15 hover:border-[#B8F542] bg-[#161B16] p-3 text-left transition-colors cursor-pointer"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-16 h-16 object-cover shrink-0 border border-[#F4F1E8]/15"
                />
                <div className="flex-1 min-w-0">
                  <div className="font-mono text-[9px] tracking-[0.16em] text-[#B8F542]">
                    {product.sku} // {product.category}
                  </div>
                  <div className="font-display font-bold text-lg truncate">
                    {product.name}
                  </div>
                  <div className="font-mono text-xs text-[#777777]">
                    ${product.price.toLocaleString()}
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#777777] group-hover:text-[#B8F542] shrink-0" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

