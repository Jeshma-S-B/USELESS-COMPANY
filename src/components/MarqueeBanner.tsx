import React from 'react';

const TICKER_ITEMS = [
  'WE SELL NOTHING YOU NEED',
  'YOUR MONEY. OUR USELESS IDEAS.',
  '0.00% UTILITY GUARANTEED',
  'SWISS-ENGINEERED REGRET',
  'FREE SHIPPING ON EMPTY BOXES',
  'LUXURY WITHOUT JUSTIFICATION',
];

export const MarqueeBanner: React.FC = () => {
  return (
    <div className="w-full bg-[#B8F542] text-[#111511] border-y border-[#111511] overflow-hidden py-3 select-none">
      <div className="animate-marquee flex items-center">
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
          <div key={idx} className="flex items-center">
            <span className="font-mono font-bold text-xs sm:text-sm tracking-[0.2em] uppercase px-6 whitespace-nowrap">
              {item}
            </span>
            <span className="text-[#111511] font-mono text-xs">//</span>
          </div>
        ))}
      </div>
    </div>
  );
};

