import React from 'react';

export const Footer: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="bg-[#171A18] text-[#F3F0E8] pt-20 pb-10 px-5 sm:px-8 lg:px-12 border-t border-[#F3F0E8]/15">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-[#F3F0E8]/14">
          {/* Brand Summary */}
          <div className="md:col-span-4 space-y-4">
            <div className="font-mono text-[10px] tracking-[0.2em] text-[#B69A67]">
              HEADQUARTERS // 47.3769° N, 8.5417° E
            </div>
            <p className="text-sm text-[#F3F0E8]/80 max-w-sm leading-relaxed">
              THE WORLD&apos;S MOST USELESS COMPANY creates museum-grade objects
              engineered to do nothing with breathtaking precision.
            </p>
            <div className="font-mono text-xs text-[#C6D0BE]">
              &ldquo;THE FUTURE OF NOTHING — WE SELL NOTHING YOU NEED.&rdquo;
            </div>
          </div>

          {/* Navigation Index */}
          <div className="md:col-span-2 space-y-3">
            <div className="font-mono text-[10px] tracking-[0.2em] text-[#AAA99F]">
              INDEX
            </div>
            <ul className="space-y-2.5 font-mono text-xs">
              {[
                { label: 'HOME', id: 'home' },
                { label: 'THE COLLECTION', id: 'collection' },
                { label: 'MYSTERY VAULT', id: 'mystery-box' },
                { label: 'OUR PHILOSOPHY', id: 'philosophy' },
                { label: 'ABOUT', id: 'about' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className="text-[#F3F0E8]/85 hover:text-[#B69A67] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Disclaimer */}
          <div className="md:col-span-3 space-y-3 font-mono text-xs">
            <div className="text-[10px] tracking-[0.2em] text-[#AAA99F]">
              LEGAL DISCLAIMERS
            </div>
            <p className="text-[#AAA99F] leading-relaxed text-[11px]">
              No product listed on this website is intended to diagnose, treat,
              assist, hold, illuminate, amplify, or accomplish anything. Any
              accidental usefulness should be reported immediately to customer
              indifference.
            </p>
          </div>

          {/* Team Attribution */}
          <div className="md:col-span-3">
            <div className="border border-[#F3F0E8]/16 bg-[#1E221F] p-4 space-y-3 font-mono">
              <div className="text-[10px] tracking-[0.2em] text-[#B69A67]">
                TEAM ATTRIBUTION
              </div>
              <div className="space-y-2 text-[11px]">
                <div className="flex items-center justify-between gap-2 border-b border-[#F3F0E8]/12 pb-2">
                  <span className="text-[#AAA99F]">TEAM NAME</span>
                  <span className="text-[#F3F0E8] font-bold">DESIGN CREW</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#AAA99F]">TEAM ID</span>
                  <span className="text-[#B69A67] font-bold">TEAM-26-0046</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Monumental Typographic Mark — sized to avoid clipping at 390px, 768px, and 1440px */}
        <div className="py-10 overflow-x-clip">
          <div className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.88] text-[clamp(2.25rem,11.2vw,11rem)] text-[#F3F0E8] select-none pr-2 whitespace-nowrap">
            THE USELESS<span className="text-[#B69A67]">®</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#F3F0E8]/14 font-mono text-[10px] tracking-[0.16em] text-[#AAA99F]">
          <span>
            © 2026 THE WORLD&apos;S MOST USELESS COMPANY. ALL RIGHTS
            UNNECESSARY.
          </span>
          <span className="text-[#B69A67]">
            YOUR MONEY. OUR USELESS IDEAS.
          </span>
        </div>
      </div>
    </footer>
  );
};
