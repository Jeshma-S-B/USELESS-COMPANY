import React from 'react';

const TICKER_ITEMS = [
  'THE FUTURE OF NOTHING',
  'WE SELL NOTHING YOU NEED',
  '0.00% UTILITY GUARANTEED',
  'CURATED IN ZÜRICH',
  'SWISS-ENGINEERED EMPTINESS',
  'LUXURY WITHOUT JUSTIFICATION',
];

export const MarqueeBanner: React.FC = () => {
  return (
    <div className="w-full bg-[#173D32] text-[#F3F0E8] border-y border-[#171A18]/25 overflow-hidden py-3 select-none">
      <div className="animate-marquee flex items-center">
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
          <div key={idx} className="flex items-center">
            <span className="font-mono font-medium text-[11px] sm:text-xs tracking-[0.24em] uppercase px-7 whitespace-nowrap">
              {item}
            </span>
            <span className="text-[#B69A67] font-mono text-xs">//</span>
          </div>
        ))}
      </div>
    </div>
  );
};
