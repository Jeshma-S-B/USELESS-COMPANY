import React from 'react';

export const Footer: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="bg-[#111511] text-[#F4F1E8] pt-20 pb-10 px-5 sm:px-8 lg:px-12 border-t border-[#F4F1E8]/15">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-[#F4F1E8]/15">
          <div className="md:col-span-5 space-y-4">
            <div className="font-mono text-[10px] tracking-[0.2em] text-[#B8F542]">
              HEADQUARTERS // 47.3769° N, 8.5417° E
            </div>
            <p className="text-sm text-[#F4F1E8]/75 max-w-sm leading-relaxed">
              THE WORLD&apos;S MOST USELESS COMPANY creates museum-grade objects
              engineered to do nothing with breathtaking precision.
            </p>
            <div className="font-mono text-xs text-[#B8F542]">
              &ldquo;WE SELL NOTHING YOU NEED.&rdquo;
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="font-mono text-[10px] tracking-[0.2em] text-[#777777]">
              INDEX
            </div>
            <ul className="space-y-2 font-mono text-xs">
              {[
                { label: 'HOME', id: 'home' },
                { label: 'THE COLLECTION', id: 'collection' },
                { label: 'OUR PHILOSOPHY', id: 'philosophy' },
                { label: 'ABOUT', id: 'about' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className="hover:text-[#B8F542] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3 font-mono text-xs">
            <div className="text-[10px] tracking-[0.2em] text-[#777777]">
              LEGAL DISCLAIMERS
            </div>
            <p className="text-[#F4F1E8]/60 leading-relaxed text-[11px]">
              No product listed on this website is intended to diagnose, treat,
              assist, hold, illuminate, amplify, or accomplish anything. Any
              accidental usefulness should be reported immediately to customer
              indifference.
            </p>
          </div>
        </div>

        {/* Monumental Typographic Mark */}
        <div className="py-10 overflow-hidden">
          <div className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.82] text-[clamp(3.2rem,14vw,13.5rem)] text-[#F4F1E8] select-none">
            THE USELESS<span className="text-[#B8F542]">®</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#F4F1E8]/15 font-mono text-[10px] tracking-[0.16em] text-[#777777]">
          <span>
            © 2026 THE WORLD&apos;S MOST USELESS COMPANY. ALL RIGHTS
            UNNECESSARY.
          </span>
          <span className="text-[#B8F542]">YOUR MONEY. OUR USELESS IDEAS.</span>
        </div>
      </div>
    </footer>
  );
};

