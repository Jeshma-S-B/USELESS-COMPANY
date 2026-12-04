import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  Award,
  FileCheck2,
  ShoppingBag,
} from 'lucide-react';
import { Product } from '../data/products';
import { useDialogA11y } from '../hooks/useDialogA11y';
import { CertificateOfUselessness } from './CertificateOfUselessness';
import { MysteryBoxReveal } from './MysteryBoxReveal';
import {
  CompletedCheckoutRecord,
  MYSTERY_BOX_PRICE_INR,
  drawMysteryProducts,
  formatMixedTotals,
  formatProductPrice,
  isMysteryBox,
  loadLastCheckout,
  saveCheckoutOpenState,
  saveLastCheckout,
} from '../data/mysteryBox';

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
  const [certificateAdded, setCertificateAdded] = useState(true);
  const [lastCheckout, setLastCheckout] =
    useState<CompletedCheckoutRecord | null>(() => loadLastCheckout());
  const [drawerView, setDrawerView] = useState<'cart' | 'receipt'>(() =>
    items.length === 0 && loadLastCheckout() ? 'receipt' : 'cart'
  );
  const [animateRevealOnOpen, setAnimateRevealOnOpen] = useState(false);

  const drawerRef = useRef<HTMLElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  // Sync view when drawer opens so empty bag with persisted checkout shows preserved record,
  // while non-empty bag opens the active cart (never re-rolling lastCheckout).
  useEffect(() => {
    if (!isOpen) return;
    if (items.length > 0) {
      setDrawerView('cart');
      setAnimateRevealOnOpen(false);
    } else if (lastCheckout) {
      setDrawerView('receipt');
      setAnimateRevealOnOpen(false);
    } else {
      setDrawerView('cart');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const handleClose = () => {
    // Closing the drawer NEVER deletes or deactivates the saved completed checkout record.
    saveCheckoutOpenState(false);
    setAnimateRevealOnOpen(false);
    onClose();
  };

  useDialogA11y(isOpen, handleClose, drawerRef, closeBtnRef);

  if (!isOpen) return null;

  const usdTotal = items.reduce(
    (sum, item) =>
      isMysteryBox(item.product) ? sum : sum + item.product.price * item.quantity,
    0
  );
  const inrTotal = items.reduce(
    (sum, item) =>
      isMysteryBox(item.product)
        ? sum + MYSTERY_BOX_PRICE_INR * item.quantity
        : sum,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    if (items.length === 0) return;

    const numericToken = Math.floor(100000 + Math.random() * 900000);
    const code = `USL-${numericToken}`;
    const randomSuffix = Math.random().toString(36).slice(2, 6).toUpperCase();
    const issueDate = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const normalItems = items
      .filter((item) => !isMysteryBox(item.product))
      .map((item) => ({
        product: item.product,
        quantity: item.quantity,
      }));

    const mysteryBoxCount = items
      .filter((item) => isMysteryBox(item.product))
      .reduce((sum, item) => sum + item.quantity, 0);

    const revealedBoxes =
      mysteryBoxCount > 0 ? drawMysteryProducts(mysteryBoxCount) : [];

    const certificateData = certificateAdded
      ? {
          certificateId: `COU-${numericToken}-${randomSuffix}`,
          dossierId: code,
          issueDate,
          items: normalItems,
          revealedBoxes,
          totalProducts: totalCount,
          usdTotal,
          inrTotal,
        }
      : null;

    const record: CompletedCheckoutRecord = {
      receiptCode: code,
      issueDate,
      usdTotal,
      inrTotal,
      totalProducts: totalCount,
      normalItems,
      revealedBoxes,
      certificateData,
    };

    saveLastCheckout(record);
    saveCheckoutOpenState(true);
    setLastCheckout(record);
    setAnimateRevealOnOpen(true);
    setDrawerView('receipt');
    onClearCart();
  };

  const showingReceipt = drawerView === 'receipt' && Boolean(lastCheckout);
  const showingCertificate = Boolean(
    showingReceipt && lastCheckout?.certificateData
  );
  const showingMysteryReveal = Boolean(
    showingReceipt && (lastCheckout?.revealedBoxes.length ?? 0) > 0
  );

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
          showingCertificate || showingMysteryReveal ? 'max-w-2xl' : 'max-w-md'
        } bg-[#171A18] text-[#F3F0E8] border-l border-[#F3F0E8]/15 h-full flex flex-col justify-between shadow-[-24px_0_64px_rgba(0,0,0,0.45)] transition-[max-width] duration-300`}
      >
        {/* Header */}
        <div className="no-print p-6 border-b border-[#F3F0E8]/14 flex items-center justify-between gap-4">
          <div>
            <div className="font-mono text-[10px] tracking-[0.2em] text-[#B69A67]">
              {showingReceipt
                ? `ARCHIVE DOSSIER // ${lastCheckout?.receiptCode}`
                : `ACQUISITION BAG // ${totalCount} ITEM${totalCount === 1 ? '' : 'S'}`}
            </div>
            <h2 className="font-display font-bold text-2xl tracking-[-0.03em] mt-0.5">
              {showingReceipt ? 'ACQUISITION CONFIRMED' : 'YOUR UNNECESSARY HAUL'}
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
          {showingReceipt && lastCheckout ? (
            <div className="space-y-6">
              {/* Navigation back to active bag if items were added */}
              {items.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    saveCheckoutOpenState(false);
                    setDrawerView('cart');
                  }}
                  className="no-print w-full flex items-center justify-between border border-[#B69A67]/45 bg-[#1E221F] px-4 py-2.5 font-mono text-[10px] tracking-[0.15em] text-[#B69A67] hover:bg-[#B69A67] hover:text-[#171A18] transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <ShoppingBag className="w-3.5 h-3.5" />
                    RETURN TO ACTIVE BAG ({totalCount} ITEM
                    {totalCount === 1 ? '' : 'S'})
                  </span>
                  <span>→</span>
                </button>
              )}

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
                      {lastCheckout.receiptCode}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#AAA99F]">SIMULATED REGRET:</span>
                    <span data-testid="checkout-simulated-total">
                      {formatMixedTotals(
                        lastCheckout.usdTotal,
                        lastCheckout.inrTotal
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#AAA99F]">PRACTICAL VALUE:</span>
                    <span>$0.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#AAA99F]">CERTIFICATE:</span>
                    <span className="text-[#F3F0E8]">
                      {lastCheckout.certificateData
                        ? `ISSUED (${lastCheckout.certificateData.certificateId})`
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

              {lastCheckout.revealedBoxes.length > 0 && (
                <MysteryBoxReveal
                  boxes={lastCheckout.revealedBoxes}
                  animateOnMount={animateRevealOnOpen}
                />
              )}

              {lastCheckout.certificateData && (
                <CertificateOfUselessness data={lastCheckout.certificateData} />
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
                cube of nothing—or a ₹199 Mystery Nothing Box—instead.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {lastCheckout && (
                <button
                  type="button"
                  onClick={() => {
                    saveCheckoutOpenState(true);
                    setAnimateRevealOnOpen(false);
                    setDrawerView('receipt');
                  }}
                  className="w-full flex items-center justify-between border border-[#B69A67]/45 bg-[#1E221F] px-3.5 py-2.5 font-mono text-[10px] tracking-[0.14em] text-[#C6D0BE] hover:border-[#B69A67] hover:text-[#B69A67] transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2 truncate">
                    <FileCheck2 className="w-3.5 h-3.5 text-[#B69A67] shrink-0" />
                    <span className="truncate">
                      LAST ARCHIVED DOSSIER:{' '}
                      {lastCheckout.certificateData?.certificateId ??
                        lastCheckout.receiptCode}
                    </span>
                  </span>
                  <span className="text-[#B69A67] font-bold shrink-0 ml-2">
                    VIEW →
                  </span>
                </button>
              )}

              {items.map(({ product, quantity }) => {
                const mystery = isMysteryBox(product);
                return (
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
                            {mystery ? ' · REVEALED AT CHECKOUT' : ''}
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
                          {formatProductPrice({
                            id: product.id,
                            price: product.price * quantity,
                          })}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}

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
        {items.length > 0 && !showingReceipt && (
          <div className="no-print p-6 border-t border-[#F3F0E8]/14 bg-[#1E221F] space-y-4">
            <div className="space-y-1.5 font-mono text-xs">
              <div className="flex justify-between text-[#AAA99F]">
                <span>SHIPPING (EMPTY BOXES)</span>
                <span className="text-[#F3F0E8]">FREE</span>
              </div>
              <div className="flex justify-between text-base font-bold pt-2 border-t border-[#F3F0E8]/12">
                <span>TOTAL REGRET</span>
                <span
                  data-testid="cart-subtotal"
                  className="text-[#B69A67]"
                >
                  {formatMixedTotals(usdTotal, inrTotal)}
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
