import React, { useEffect, useState } from 'react';
import { X, Plus, Minus, Trash2, ArrowRight, Award } from 'lucide-react';
import { Product } from '../data/products';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [checkedOut, setCheckedOut] = useState(false);
  const [receiptCode, setReceiptCode] = useState('');
  const [certificateAdded, setCertificateAdded] = useState(true);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    const code = `USL-${Math.floor(100000 + Math.random() * 900000)}`;
    setReceiptCode(code);
    setCheckedOut(true);
    onClearCart();
  };

  const handleClose = () => {
    setCheckedOut(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[80] bg-[#111511]/80 backdrop-blur-sm flex justify-end"
      onClick={handleClose}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-[#111511] text-[#F4F1E8] border-l border-[#F4F1E8]/20 h-full flex flex-col justify-between"
      >
        {/* Header */}
        <div className="p-6 border-b border-[#F4F1E8]/15 flex items-center justify-between">
          <div>
            <div className="font-mono text-[10px] tracking-[0.2em] text-[#B8F542]">
              ACQUISITION BAG // {totalCount} ITEM{totalCount === 1 ? '' : 'S'}
            </div>
            <h2 className="font-display font-bold text-2xl tracking-[-0.03em] mt-0.5">
              YOUR UNNECESSARY HAUL
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close bag"
            className="p-2 border border-[#F4F1E8]/25 hover:bg-[#B8F542] hover:text-[#111511] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {checkedOut ? (
            <div className="border border-[#B8F542] bg-[#171C17] p-6 space-y-5">
              <div className="flex items-center gap-3 text-[#B8F542]">
                <Award className="w-7 h-7" />
                <span className="font-mono text-xs font-bold tracking-[0.18em]">
                  TRANSACTION SIMULATED
                </span>
              </div>
              <h3 className="font-display font-bold text-3xl leading-tight">
                CONGRATULATIONS ON BUYING NOTHING YOU NEEDED.
              </h3>
              <p className="text-sm text-[#F4F1E8]/75 leading-relaxed">
                No actual money was charged, because even our checkout refuses
                to be productive. However, your official Certificate of
                Irresponsibility has been minted below.
              </p>
              <div className="border-t border-[#F4F1E8]/15 pt-4 font-mono text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-[#777777]">DOSSIER ID:</span>
                  <span className="text-[#B8F542]">{receiptCode}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#777777]">PRACTICAL VALUE:</span>
                  <span>$0.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#777777]">SOCIAL PRESTIGE:</span>
                  <span className="text-[#B8F542]">INEXPLICABLY HIGH</span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-full bg-[#B8F542] text-[#111511] font-mono font-bold text-xs tracking-[0.16em] py-3.5 hover:bg-[#F4F1E8] transition-colors cursor-pointer"
              >
                RETURN TO EMPTINESS
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 border border-[#F4F1E8]/20 flex items-center justify-center font-mono text-xl text-[#777777] mb-5">
                0
              </div>
              <h3 className="font-display font-bold text-xl">
                YOUR BAG CONTAINS LITERAL NOTHING.
              </h3>
              <p className="text-sm text-[#777777] mt-2 max-w-xs">
                Unfortunately, literal nothing is free. Add our $1,250 glass
                cube of nothing instead.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="border border-[#F4F1E8]/15 p-3.5 flex gap-4 bg-[#161B16]"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-20 h-24 object-cover border border-[#F4F1E8]/15 shrink-0"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-mono text-[9px] tracking-[0.16em] text-[#B8F542]">
                          {product.sku}
                        </div>
                        <h4 className="font-display font-bold text-base leading-tight">
                          {product.name}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="text-[#777777] hover:text-[#B8F542] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-[#F4F1E8]/25">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, -1)}
                          aria-label="Decrease quantity"
                          className="px-2.5 py-1 hover:bg-[#B8F542] hover:text-[#111511] transition-colors cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-mono text-xs px-3">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, 1)}
                          aria-label="Increase quantity"
                          className="px-2.5 py-1 hover:bg-[#B8F542] hover:text-[#111511] transition-colors cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="font-mono font-bold text-sm">
                        ${(product.price * quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Complimentary Irresponsibility Certificate */}
              <label className="flex items-start gap-3 border border-[#F4F1E8]/15 p-3.5 cursor-pointer hover:border-[#B8F542]/60 transition-colors">
                <input
                  type="checkbox"
                  checked={certificateAdded}
                  onChange={(e) => setCertificateAdded(e.target.checked)}
                  className="mt-1 accent-[#B8F542]"
                />
                <span className="font-mono text-[11px] text-[#F4F1E8]/80 leading-relaxed">
                  Include signed{' '}
                  <strong className="text-[#B8F542]">
                    Certificate of Financial Irresponsibility
                  </strong>{' '}
                  (Complimentary — $0)
                </span>
              </label>
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && !checkedOut && (
          <div className="p-6 border-t border-[#F4F1E8]/15 bg-[#151A15] space-y-4">
            <div className="space-y-1.5 font-mono text-xs">
              <div className="flex justify-between text-[#777777]">
                <span>SHIPPING (EMPTY BOXES)</span>
                <span className="text-[#F4F1E8]">FREE</span>
              </div>
              <div className="flex justify-between text-base font-bold pt-2 border-t border-[#F4F1E8]/10">
                <span>TOTAL REGRET</span>
                <span className="text-[#B8F542]">
                  ${subtotal.toLocaleString()}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#B8F542] text-[#111511] font-mono font-bold text-xs tracking-[0.18em] uppercase py-4 hover:bg-[#F4F1E8] transition-colors cursor-pointer"
            >
              <span>PROCEED TO POINTLESS CHECKOUT</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};

