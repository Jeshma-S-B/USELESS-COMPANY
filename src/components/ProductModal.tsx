import React, { useEffect, useState } from 'react';
import { X, Plus, Minus, ShieldAlert, Check } from 'lucide-react';
import { Product } from '../data/products';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setQuantity(1);
    setAdded(false);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  const handleAcquire = () => {
    onAddToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div
      className="fixed inset-0 z-[70] bg-[#111511]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl bg-[#F4F1E8] text-[#111511] border-2 border-[#111511] shadow-[14px_14px_0px_#B8F542] grid grid-cols-1 lg:grid-cols-12 overflow-hidden my-auto max-h-[92vh] overflow-y-auto"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product dossier"
          className="absolute top-4 right-4 z-20 w-10 h-10 bg-[#111511] text-[#F4F1E8] hover:bg-[#B8F542] hover:text-[#111511] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Product Image */}
        <div className="lg:col-span-6 bg-[#111511] relative min-h-[320px] lg:min-h-[540px]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 left-4 bg-[#B8F542] text-[#111511] font-mono font-bold text-[10px] tracking-[0.18em] px-3 py-1.5 border border-[#111511]">
            {product.sku} // {product.edition}
          </div>
          <div className="absolute bottom-4 left-4 right-4 bg-[#111511]/90 text-[#F4F1E8] border border-[#F4F1E8]/20 p-3 flex items-center justify-between font-mono text-[10px] tracking-[0.16em]">
            <span>CERTIFIED USEFULNESS RATING</span>
            <span className="text-[#B8F542] font-bold">
              {product.usefulnessScore}
            </span>
          </div>
        </div>

        {/* Right: Editorial Dossier */}
        <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div>
            <div className="font-mono text-[10px] tracking-[0.2em] text-[#777777] uppercase">
              {product.category} // OBJECT {product.index}
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.035em] mt-1">
              {product.name}
            </h2>
            <p className="font-mono text-xs tracking-[0.14em] uppercase text-[#777777] mt-1">
              {product.subtitle}
            </p>

            <div className="mt-4 pb-4 border-b border-[#111511]/15 flex items-baseline gap-3">
              <span className="font-display font-bold text-3xl">
                ${product.price.toLocaleString()}
              </span>
              <span className="font-mono text-[10px] tracking-[0.14em] text-[#777777]">
                EXCLUDING PRACTICALITY
              </span>
            </div>

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#111511]/85">
              {product.editorialDescription}
            </p>

            {/* Technical Specs Table */}
            <div className="mt-6 border-t border-[#111511]/20">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-center justify-between py-2.5 border-b border-[#111511]/15 font-mono text-[11px]"
                >
                  <span className="text-[#777777]">{spec.label}</span>
                  <span className="font-bold text-[#111511] text-right">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Absurd Warning */}
            <div className="mt-5 bg-[#111511] text-[#F4F1E8] p-3.5 flex items-start gap-3">
              <ShieldAlert className="w-4 h-4 text-[#B8F542] shrink-0 mt-0.5" />
              <p className="font-mono text-[11px] leading-relaxed">
                <span className="text-[#B8F542] font-bold">ADVISORY: </span>
                {product.warning}
              </p>
            </div>
          </div>

          {/* Quantity + Add Button */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <div className="flex items-center justify-between border border-[#111511] bg-[#F4F1E8]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="p-3.5 hover:bg-[#111511] hover:text-[#F4F1E8] transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-mono font-bold text-sm px-5">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="p-3.5 hover:bg-[#111511] hover:text-[#F4F1E8] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAcquire}
              className={`flex-1 inline-flex items-center justify-center gap-2 font-mono font-bold text-xs tracking-[0.16em] uppercase py-4 px-6 border border-[#111511] transition-colors cursor-pointer ${
                added
                  ? 'bg-[#B8F542] text-[#111511]'
                  : 'bg-[#111511] text-[#B8F542] hover:bg-[#B8F542] hover:text-[#111511]'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>ADDED TO BAG</span>
                </>
              ) : (
                <span>
                  ADD TO BAG — ${(product.price * quantity).toLocaleString()}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

