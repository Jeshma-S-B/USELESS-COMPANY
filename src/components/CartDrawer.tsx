import React, { useRef, useState } from 'react';
import { X, Plus, Minus, Trash2, ArrowRight, Award } from 'lucide-react';
import { Product } from '../data/products';
import { useDialogA11y } from '../hooks/useDialogA11y';
import {
  CertificateData,
  CertificateOfUselessness,
} from './CertificateOfUselessness';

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
  const [receiptTotal, setReceiptTotal] = useState(0);
  const [certificateAdded, setCertificateAdded] = useState(true);
  const [certificateData, setCertificateData] =
    useState<CertificateData | null>(null);

  const drawerRef = useRef<HTMLElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const handleClose = () => {
    setCheckedOut(false);
    setCertificateData(null);
    onClose();
  };

  useDialogA11y(isOpen, handleClose, drawerRef, closeBtnRef);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    const numericToken = Math.floor(100000 + Math.random() * 900000);
    const code = `USL-${numericToken}`;
    const randomSuffix = Math.random().toString(36).slice(2, 6).toUpperCase();
    const issueDate = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const snapshotItems = items.map((item) => ({
      product: item.product,
      quantity: item.quantity,
    }));

    setReceiptCode(code);
    setReceiptTotal(subtotal);
    setCertificateData(
      certificateAdded
        ? {
            certificateId: `COU-${numericToken}-${randomSuffix}`,
            dossierId: code,
            issueDate,
            items: snapshotItems,
            totalProducts: totalCount,
            totalAmount: subtotal,
          }
        : null
    );
    setCheckedOut(true);
    onClearCart();
  };

  const showingCertificate = Boolean(checkedOut && certificateData);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Acquisition bag"
      className="cart-drawer-print-backdrop fixed inset-0 z-[80] bg-[#171A18]/80 backdrop-blur-sm flex justify-end"
      onClick={handleClose}
    >
      <aside
        ref={drawerRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className={`cart-drawer-print-aside w-full ${
          showingCertificate ? 'max-w-2xl' : 'max-w-md'
        } bg-[#171A18] text-[#F3F0E8] border-l border-[#F3F0E8]/15 h-full flex flex-col justify-between shadow-[-24px_0_64px_rgba(0,0,0,0.45)] transition-[max-width] duration-300`}
      >
        {/* Header */}
        <div className="no-print p-6 border-b border-[#F3F0E8]/14 flex items-center justify-between">
          <div>
            <div className="font-mono text-[10px] tracking-[0.2em] text-[#B69A67]">
              ACQUISITION BAG // {totalCount} ITEM{totalCount === 1 ? '' : 'S'}
            </div>
            <h2 className="font-display font-bold text-2xl tracking-[-0.03em] mt-0.5">
              YOUR UNNECESSARY HAUL
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={handleClose}
            aria-label="Close bag"
            className="p-2 border border-[#F3F0E8]/20 hover:bg-[#B69A67] hover:text-[#171A18] hover:border-[#B69A67] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="cart-drawer-print-scroll flex-1 overflow-y-auto p-4 sm:p-6">
          {checkedOut ? (
            <div className="space-y-6">
              <div className="no-print border border-[#B69A67]/45 bg-[#1E221F] p-5 sm:p-6 space-y-5 shadow-[0_18px_48px_rgba(0,0,0,0.35)]">
                <div className="flex items-center gap-3 text-[#B69A67]">
                  <Award className="w-6 h-6" />
                  <span className="font-mono text-xs font-bold tracking-[0.18em]">
                    TRANSACTION SIMULATED
                  </span>
                </div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl leading-tight">
                  CONGRATULATIONS ON BUYING NOTHING YOU NEEDED.
                </h3>
                <p className="text-sm text-[#F3F0E8]/80 leading-relaxed">
                  No actual money was charged, because even our checkout refuses
                  to be productive. Your simulated acquisition dossier has been
                  archived below.
                </p>
                <div className="border-t border-[#F3F0E8]/14 pt-4 font-mono text-xs space-y-2">
                  <div className="flex justify-between">
                    <span className="text-[#AAA99F]">DOSSIER ID:</span>
                    <span className="text-[#B69A67] font-bold">
                      {receiptCode}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#AAA99F]">SIMULATED REGRET:</span>
                    <span>${receiptTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#AAA99F]">PRACTICAL VALUE:</span>
                    <span>$0.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#AAA99F]">CERTIFICATE:</span>
                    <span className="text-[#F3F0E8]">
                      {certificateData
                        ? `ISSUED (${certificateData.certificateId})`
                        : 'DECLINED'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#AAA99F]">SOCIAL PRESTIGE:</span>
                    <span className="text-[#C6D0BE]">INEXPLICABLY HIGH</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full bg-[#B69A67] text-[#171A18] font-mono font-bold text-xs tracking-[0.16em] py-3.5 hover:bg-[#F3F0E8] transition-colors cursor-pointer"
                >
                  RETURN TO EMPTINESS
                </button>
              </div>

              {certificateData && (
                <CertificateOfUselessness data={certificateData} />
              )}
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 border border-[#F3F0E8]/20 flex items-center justify-center font-mono text-xl text-[#AAA99F] mb-5">
                0
              </div>
              <h3 className="font-display font-bold text-xl">
                YOUR BAG CONTAINS LITERAL NOTHING.
              </h3>
              <p className="text-sm text-[#AAA99F] mt-2 max-w-xs leading-relaxed">
                Unfortunately, literal nothing is free. Add our $1,250 glass
                cube of nothing instead.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="border border-[#F3F0E8]/14 p-3.5 flex gap-4 bg-[#1E221F]"
                >
                  <div className="w-20 h-24 flex items-center justify-center bg-[#141715] border border-[#F3F0E8]/15 shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="max-w-[85%] max-h-[85%] w-auto h-auto object-contain"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] tracking-[0.14em] text-[#B69A67]">
                          {product.sku}
                        </div>
                        <h4 className="font-display font-bold text-base leading-tight truncate">
                          {product.name}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="text-[#AAA99F] hover:text-[#B69A67] transition-colors cursor-pointer shrink-0 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-[#F3F0E8]/22">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, -1)}
                          aria-label={`Decrease quantity of ${product.name}`}
                          className="px-2.5 py-1 hover:bg-[#B69A67] hover:text-[#171A18] transition-colors cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-mono text-xs px-3">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, 1)}
                          aria-label={`Increase quantity of ${product.name}`}
                          className="px-2.5 py-1 hover:bg-[#B69A67] hover:text-[#171A18] transition-colors cursor-pointer"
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

              {/* Complimentary Certificate of Uselessness */}
              <label className="flex items-start gap-3 border border-[#F3F0E8]/14 bg-[#1E221F]/70 p-3.5 cursor-pointer hover:border-[#B69A67]/60 transition-colors">
                <input
                  type="checkbox"
                  checked={certificateAdded}
                  onChange={(e) => setCertificateAdded(e.target.checked)}
                  className="mt-1 accent-[#B69A67]"
                />
                <span className="font-mono text-[11px] text-[#F3F0E8]/85 leading-relaxed">
                  Include signed{' '}
                  <strong className="text-[#B69A67]">
                    Certificate of Uselessness
                  </strong>{' '}
                  (Complimentary — $0)
                </span>
              </label>
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && !checkedOut && (
          <div className="p-6 border-t border-[#F3F0E8]/14 bg-[#1E221F] space-y-4">
            <div className="space-y-1.5 font-mono text-xs">
              <div className="flex justify-between text-[#AAA99F]">
                <span>SHIPPING (EMPTY BOXES)</span>
                <span className="text-[#F3F0E8]">FREE</span>
              </div>
              <div className="flex justify-between text-base font-bold pt-2 border-t border-[#F3F0E8]/12">
                <span>TOTAL REGRET</span>
                <span className="text-[#B69A67]">
                  ${subtotal.toLocaleString()}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#B69A67] text-[#171A18] font-mono font-bold text-xs tracking-[0.18em] uppercase py-4 hover:bg-[#F3F0E8] transition-colors cursor-pointer"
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
