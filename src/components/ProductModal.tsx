import React, { useEffect, useRef, useState } from 'react';
import { X, Plus, Minus, ShieldAlert, Check } from 'lucide-react';
import { Product } from '../data/products';
import { formatProductPrice } from '../data/mysteryBox';
import { useDialogA11y } from '../hooks/useDialogA11y';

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

  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useDialogA11y(Boolean(product), onClose, modalRef, closeBtnRef);

  useEffect(() => {
    setQuantity(1);
    setAdded(false);
  }, [product]);

  if (!product) return null;

  const handleAcquire = () => {
    onAddToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} dossier`}
      className="fixed inset-0 z-[70] bg-[#171A18]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl bg-[#F3F0E8] text-[#171A18] border border-[#171A18]/30 shadow-[0_32px_90px_rgba(0,0,0,0.65)] grid grid-cols-1 lg:grid-cols-12 overflow-hidden my-auto max-h-[92vh] overflow-y-auto"
      >
        {/* Close Button */}
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close product dossier"
          className="absolute top-4 right-4 z-20 w-10 h-10 bg-[#171A18] text-[#F3F0E8] hover:bg-[#B69A67] hover:text-[#171A18] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Product Image */}
        <div className="lg:col-span-6 bg-[#171A18] relative min-h-[300px] lg:min-h-[540px] flex items-center justify-center px-6 pt-16 pb-16 sm:px-8 border-b lg:border-b-0 lg:border-r border-[#171A18]/20">
          <img
            src={product.image}
            alt={product.name}
            className="max-w-[85%] max-h-[85%] w-auto h-auto object-contain shadow-[0_18px_44px_rgba(0,0,0,0.4)]"
          />
          <div className="absolute top-4 left-4 bg-[#F3F0E8]/95 text-[#171A18] font-mono font-bold text-[10px] tracking-[0.16em] px-3 py-1.5 border border-[#171A18]/30">
            {product.sku} // {product.edition}
          </div>
          <div className="absolute bottom-4 left-4 right-4 bg-[#171A18]/92 text-[#F3F0E8] border border-[#F3F0E8]/15 p-3 flex items-center justify-between font-mono text-[10px] tracking-[0.16em]">
            <span className="text-[#AAA99F]">CERTIFIED USEFULNESS RATING</span>
            <span className="text-[#B69A67] font-bold">
              {product.usefulnessScore}
            </span>
          </div>
        </div>

        {/* Right: Editorial Dossier */}
        <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div>
            <div className="font-mono text-[10px] tracking-[0.2em] text-[#57564F] uppercase">
              EXHIBIT {product.index} // {product.category}
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.035em] mt-1 pr-10">
              {product.name}
            </h2>
            <p className="font-serif-editorial italic text-xl text-[#173D32] mt-1">
              {product.subtitle}
            </p>

            <div className="mt-4 pb-4 border-b border-[#171A18]/15 flex items-baseline justify-between gap-3">
              <span className="font-display font-bold text-3xl text-[#171A18]">
                {formatProductPrice(product)}
              </span>
              <span className="font-mono text-[10px] tracking-[0.14em] text-[#57564F]">
                EXCLUDING PRACTICALITY
              </span>
            </div>

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#171A18]/85">
              {product.editorialDescription}
            </p>

            {/* Technical Specs Table */}
            <div className="mt-6 border-t border-[#171A18]/20">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-center justify-between gap-4 py-2.5 border-b border-[#171A18]/12 font-mono text-[11px]"
                >
                  <span className="text-[#57564F]">{spec.label}</span>
                  <span className="font-bold text-[#171A18] text-right">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Advisory Warning */}
            <div className="mt-5 bg-[#171A18] text-[#F3F0E8] p-3.5 flex items-start gap-3 border border-[#171A18]">
              <ShieldAlert className="w-4 h-4 text-[#B69A67] shrink-0 mt-0.5" />
              <p className="font-mono text-[11px] leading-relaxed">
                <span className="text-[#B69A67] font-bold">ADVISORY: </span>
                {product.warning}
              </p>
            </div>
          </div>

          {/* Quantity + Add Button */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <div className="flex items-center justify-between border border-[#171A18]/35 bg-[#F3F0E8]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="p-3.5 hover:bg-[#171A18] hover:text-[#F3F0E8] transition-colors cursor-pointer"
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
                className="p-3.5 hover:bg-[#171A18] hover:text-[#F3F0E8] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAcquire}
              className={`flex-1 inline-flex items-center justify-center gap-2 font-mono font-bold text-xs tracking-[0.16em] uppercase py-4 px-6 border transition-colors cursor-pointer ${
                added
                  ? 'bg-[#173D32] text-[#F3F0E8] border-[#173D32]'
                  : 'bg-[#171A18] text-[#F3F0E8] border-[#171A18] hover:bg-[#B69A67] hover:text-[#171A18] hover:border-[#B69A67]'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>ADDED TO BAG</span>
                </>
              ) : (
                <span>
                  ADD TO BAG —{' '}
                  {formatProductPrice({
                    id: product.id,
                    price: product.price * quantity,
                  })}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
