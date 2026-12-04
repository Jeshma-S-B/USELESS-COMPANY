import React from 'react';
import { Printer, FileDown } from 'lucide-react';
import {
  MYSTERY_BOX_PRICE_INR,
  MysteryCertificateData,
  formatCurrencyAmount,
  formatMixedTotals,
  formatProductPrice,
} from '../data/mysteryBox';

export type CertificateData = MysteryCertificateData;

interface CertificateOfUselessnessProps {
  data: MysteryCertificateData;
}

export const CertificateOfUselessness: React.FC<CertificateOfUselessnessProps> = ({
  data,
}) => {
  const handlePrint = () => {
    window.print();
  };

  const exhibitLineCount = data.items.length + data.revealedBoxes.length;

  return (
    <div className="space-y-4">
      {/* Screen-Only Action Bar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-2.5 border border-[#B69A67]/35 bg-[#171A18] p-3">
        <span className="font-mono text-[10px] tracking-[0.16em] text-[#C6D0BE]">
          OFFICIAL DOCUMENT READY // {data.certificateId}
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 border border-[#F3F0E8]/25 bg-[#1E221F] text-[#F3F0E8] hover:border-[#B69A67] hover:text-[#B69A67] font-mono text-[10px] font-bold tracking-[0.15em] uppercase px-3.5 py-2 transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Certificate</span>
          </button>
          <button
            type="button"
            onClick={handlePrint}
            title="Opens the browser print dialog — choose 'Save as PDF' as destination"
            className="inline-flex items-center gap-2 bg-[#B69A67] text-[#171A18] hover:bg-[#F3F0E8] font-mono text-[10px] font-bold tracking-[0.15em] uppercase px-3.5 py-2 transition-colors cursor-pointer"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>Save as PDF</span>
          </button>
        </div>
      </div>

      {/* Printable Official Luxury Certificate Document */}
      <article
        aria-label="Certificate of Uselessness"
        className="certificate-print-sheet relative bg-[#F3F0E8] text-[#171A18] border-2 border-[#171A18] p-4 sm:p-7 shadow-[0_24px_64px_rgba(0,0,0,0.45)]"
      >
        {/* Inner Architectural Brass Frame */}
        <div className="relative border border-[#B69A67] p-4 sm:p-6">
          {/* Corner Brackets */}
          <div className="pointer-events-none absolute -top-px -left-px w-3 h-3 border-t-2 border-l-2 border-[#171A18]" />
          <div className="pointer-events-none absolute -top-px -right-px w-3 h-3 border-t-2 border-r-2 border-[#171A18]" />
          <div className="pointer-events-none absolute -bottom-px -left-px w-3 h-3 border-b-2 border-l-2 border-[#171A18]" />
          <div className="pointer-events-none absolute -bottom-px -right-px w-3 h-3 border-b-2 border-r-2 border-[#171A18]" />

          {/* Header Crest & Company Identity */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#171A18]/20 font-mono text-[9px] sm:text-[10px] tracking-[0.18em]">
            <span className="font-bold text-[#173D32]">
              THE WORLD&apos;S MOST USELESS COMPANY
            </span>
            <span className="text-[#57564F]">ZÜRICH // EST. 2026</span>
          </div>

          {/* Monumental Certificate Heading */}
          <div className="py-5 text-center border-b border-[#171A18]/15">
            <div className="font-mono text-[9px] tracking-[0.24em] text-[#57564F] uppercase mb-2">
              OFFICIAL ATTESTATION OF ZERO UTILITY
            </div>
            <h3 className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.92] text-2xl sm:text-3xl text-[#171A18]">
              CERTIFICATE{' '}
              <span className="font-serif-editorial italic font-normal lowercase text-[#B69A67] px-0.5">
                of
              </span>{' '}
              USELESSNESS
            </h3>
            <p className="mt-2.5 font-serif-editorial italic text-lg sm:text-xl text-[#173D32]">
              &ldquo;Officially Unnecessary.&rdquo;
            </p>
          </div>

          {/* Certificate Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-[#171A18]/20 font-mono text-[10px]">
            <div className="py-3 sm:pr-3 border-b lg:border-b-0 sm:border-r border-[#171A18]/15">
              <div className="text-[#57564F] tracking-[0.14em]">
                CERTIFICATE ID
              </div>
              <div
                data-testid="certificate-id"
                className="font-bold text-xs text-[#173D32] mt-1 break-all"
              >
                {data.certificateId}
              </div>
            </div>
            <div className="py-3 sm:px-3 border-b lg:border-b-0 lg:border-r border-[#171A18]/15">
              <div className="text-[#57564F] tracking-[0.14em]">ISSUE DATE</div>
              <div className="font-bold text-xs text-[#171A18] mt-1">
                {data.issueDate}
              </div>
            </div>
            <div className="py-3 sm:pr-3 lg:px-3 border-b sm:border-b-0 sm:border-r border-[#171A18]/15">
              <div className="text-[#57564F] tracking-[0.14em]">
                TOTAL PRODUCTS
              </div>
              <div className="font-bold text-xs text-[#171A18] mt-1">
                {data.totalProducts}{' '}
                {data.totalProducts === 1 ? 'ITEM' : 'ITEMS'} ({exhibitLineCount}{' '}
                {exhibitLineCount === 1 ? 'ENTRY' : 'ENTRIES'})
              </div>
            </div>
            <div className="py-3 sm:pl-3">
              <div className="text-[#57564F] tracking-[0.14em]">
                ACQUISITION TOTAL
              </div>
              <div
                data-testid="certificate-total"
                className="font-bold text-xs text-[#173D32] mt-1"
              >
                {formatMixedTotals(data.usdTotal, data.inrTotal)}
              </div>
            </div>
          </div>

          {/* Acquired Products Manifest */}
          <div className="py-4 border-b border-[#171A18]/20">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[9px] tracking-[0.18em] text-[#57564F] mb-3">
              <span>CERTIFIED ACQUIRED EXHIBITS</span>
              <span>DOSSIER // {data.dossierId}</span>
            </div>

            <div className="divide-y divide-[#171A18]/14 border border-[#171A18]/20 bg-[#EAE5DA]/60">
              {/* Standard Catalogue Purchases */}
              {data.items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  data-testid={`certificate-item-${product.sku}`}
                  className="p-3 sm:px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[9px] tracking-[0.14em] text-[#57564F]">
                      <span className="font-bold text-[#173D32]">
                        {product.sku}
                      </span>
                      <span>·</span>
                      <span>{product.edition}</span>
                      {quantity > 1 && (
                        <>
                          <span>·</span>
                          <span className="bg-[#171A18] text-[#F3F0E8] px-1.5 py-0.5 font-bold">
                            QTY {quantity}
                          </span>
                        </>
                      )}
                    </div>
                    <div className="font-display font-bold text-sm sm:text-base tracking-[-0.02em] text-[#171A18] mt-0.5">
                      {product.name}
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 font-mono">
                    <span className="bg-[#171A18] text-[#B69A67] text-[9px] font-bold tracking-[0.14em] px-2 py-0.5">
                      UTILITY {product.usefulnessScore}
                    </span>
                    <span className="text-[11px] font-bold text-[#171A18]">
                      {formatProductPrice({
                        id: product.id,
                        price: product.price * quantity,
                      })}
                    </span>
                  </div>
                </div>
              ))}

              {/* Mystery Box Revealed Exhibits (Recorded at ₹199 each, never original catalogue price) */}
              {data.revealedBoxes.map((box) => (
                <div
                  key={box.boxId}
                  data-testid={`certificate-mystery-box-${box.boxNumber}`}
                  className="p-3 sm:px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#F3F0E8]/70"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[9px] tracking-[0.14em] text-[#57564F]">
                      <span className="bg-[#173D32] text-[#F3F0E8] px-1.5 py-0.5 font-bold">
                        MYSTERY BOX #{String(box.boxNumber).padStart(2, '0')}
                      </span>
                      <span className="font-bold text-[#173D32]">
                        {box.product.sku}
                      </span>
                      <span>·</span>
                      <span>{box.product.edition}</span>
                      <span>·</span>
                      <span className="bg-[#171A18] text-[#F3F0E8] px-1.5 py-0.5 font-bold">
                        QTY 1
                      </span>
                    </div>
                    <div className="font-display font-bold text-sm sm:text-base tracking-[-0.02em] text-[#171A18] mt-0.5">
                      {box.product.name}
                    </div>
                    <div className="font-mono text-[9px] tracking-[0.12em] text-[#57564F] mt-0.5">
                      REVEALED EXHIBIT // BLIND VAULT ACQUISITION
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 font-mono">
                    <span className="bg-[#171A18] text-[#B69A67] text-[9px] font-bold tracking-[0.14em] px-2 py-0.5">
                      UTILITY {box.product.usefulnessScore}
                    </span>
                    <span className="text-[11px] font-bold text-[#173D32]">
                      {formatCurrencyAmount(MYSTERY_BOX_PRICE_INR, 'INR')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Authorization & Department of Nothing Seal */}
          <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-5">
            <div className="space-y-1.5">
              <div className="font-mono text-[9px] tracking-[0.18em] text-[#57564F]">
                AUTHORIZED BY
              </div>
              <div className="font-display font-bold text-sm tracking-[-0.02em] text-[#171A18]">
                DEPARTMENT OF NOTHING
              </div>
              <div className="w-44 border-t border-[#171A18]/35 pt-1 font-mono text-[9px] tracking-[0.12em] text-[#57564F]">
                CHIEF ARBITER OF NON-UTILITY
              </div>
              <p className="text-[10px] text-[#57564F] max-w-xs leading-relaxed pt-1">
                This instrument certifies that every listed object was acquired
                with zero practical justification and retains $0.00 functional
                value in perpetuity.
              </p>
            </div>

            {/* Official Circular Seal */}
            <div className="flex items-center gap-3 self-end sm:self-auto shrink-0">
              <div className="relative w-16 h-16">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <circle
                    cx="50"
                    cy="50"
                    r="46"
                    fill="#171A18"
                    stroke="#B69A67"
                    strokeWidth="2"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="38"
                    fill="none"
                    stroke="#B69A67"
                    strokeOpacity="0.55"
                    strokeWidth="0.8"
                    strokeDasharray="2.5 2.5"
                  />
                  <text
                    x="50"
                    y="43"
                    textAnchor="middle"
                    fill="#B69A67"
                    fontSize="8.5"
                    fontFamily="Space Mono, monospace"
                    fontWeight="700"
                    letterSpacing="1.2"
                  >
                    DEPT. OF
                  </text>
                  <text
                    x="50"
                    y="55"
                    textAnchor="middle"
                    fill="#F3F0E8"
                    fontSize="9.5"
                    fontFamily="Space Mono, monospace"
                    fontWeight="700"
                    letterSpacing="1.2"
                  >
                    NOTHING
                  </text>
                  <text
                    x="50"
                    y="67"
                    textAnchor="middle"
                    fill="#C6D0BE"
                    fontSize="7"
                    fontFamily="Space Mono, monospace"
                  >
                    0.00%
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
};
