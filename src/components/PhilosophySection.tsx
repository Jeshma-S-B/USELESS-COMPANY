import React, { useState } from 'react';
import { PHILOSOPHY_PILLARS } from '../data/products';
import { AlertTriangle, CheckSquare, Square } from 'lucide-react';

const EXCUSES = [
  { id: 'guests', label: 'I want dinner guests to ask what it does', boost: 28 },
  { id: 'desk', label: 'My desk looks dangerously productive', boost: 24 },
  { id: 'money', label: 'I have disposable income and poor impulse control', boost: 31 },
  { id: 'silence', label: 'My current speaker makes too much sound', boost: 17 },
];

export const PhilosophySection: React.FC = () => {
  const [selectedExcuses, setSelectedExcuses] = useState<string[]>(['guests']);

  const toggleExcuse = (id: string) => {
    setSelectedExcuses((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const irrationalDesire = selectedExcuses.reduce((sum, id) => {
    const found = EXCUSES.find((e) => e.id === id);
    return sum + (found ? found.boost : 0);
  }, 12);

  const clampedDesire = Math.min(irrationalDesire, 100);

  return (
    <section
      id="philosophy"
      className="relative bg-[#111511] text-[#F4F1E8] swiss-grid-dark py-24 sm:py-32 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Manifesto Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-[#F4F1E8]/15">
          <div className="lg:col-span-8">
            <div className="font-mono text-[11px] tracking-[0.2em] text-[#B8F542] mb-5">
              MANIFESTO 02 // OUR PHILOSOPHY
            </div>
            <h2 className="font-display font-bold uppercase tracking-[-0.045em] leading-[0.88] text-[clamp(2.7rem,6.6vw,6rem)]">
              YOUR MONEY.
              <br />
              <span className="text-[#B8F542]">OUR USELESS IDEAS.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-end">
            <p className="text-[#F4F1E8]/75 text-base sm:text-lg leading-relaxed border-l-2 border-[#B8F542] pl-5">
              Other companies invent fake problems so they can sell you real
              solutions. We cut out the dishonesty and sell you pure,
              unadulterated pointlessness wrapped in Swiss brutalism.
            </p>
          </div>
        </div>

        {/* Interactive Pillars + Justification Engine */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-16">
          {/* Left: 3 Editorial Pillars */}
          <div className="lg:col-span-7 divide-y divide-[#F4F1E8]/15 border-y border-[#F4F1E8]/15">
            {PHILOSOPHY_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="group py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 items-start transition-colors hover:bg-[#F4F1E8]/[0.02] px-2"
              >
                <div className="sm:col-span-2 font-mono text-3xl font-bold text-[#B8F542]">
                  {pillar.number}
                </div>
                <div className="sm:col-span-10">
                  <div className="font-mono text-[10px] tracking-[0.18em] text-[#777777] mb-1.5">
                    {pillar.tag}
                  </div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em] text-[#F4F1E8] group-hover:text-[#B8F542] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-[#F4F1E8]/75 text-sm sm:text-base leading-relaxed max-w-2xl">
                    {pillar.body}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Interactive Need-Justification Simulator */}
          <div className="lg:col-span-5">
            <div className="border border-[#B8F542]/50 bg-[#171C17] p-6 sm:p-8 shadow-[10px_10px_0px_#B8F542]">
              <div className="flex items-center justify-between border-b border-[#F4F1E8]/15 pb-4 mb-6">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.18em] text-[#B8F542]">
                    INTERACTIVE DIAGNOSTIC
                  </div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl tracking-[-0.02em] mt-1">
                    NEED JUSTIFICATION ENGINE
                  </h3>
                </div>
                <AlertTriangle className="w-5 h-5 text-[#B8F542] shrink-0" />
              </div>

              <p className="font-mono text-xs text-[#777777] mb-5">
                SELECT ALL STATEMENTS THAT APPLY TO YOU:
              </p>

              <div className="space-y-3">
                {EXCUSES.map((excuse) => {
                  const active = selectedExcuses.includes(excuse.id);
                  return (
                    <button
                      key={excuse.id}
                      type="button"
                      onClick={() => toggleExcuse(excuse.id)}
                      className={`w-full flex items-start gap-3 p-3.5 border text-left transition-all cursor-pointer ${
                        active
                          ? 'border-[#B8F542] bg-[#B8F542]/10 text-[#F4F1E8]'
                          : 'border-[#F4F1E8]/15 text-[#F4F1E8]/70 hover:border-[#F4F1E8]/40'
                      }`}
                    >
                      {active ? (
                        <CheckSquare className="w-4 h-4 text-[#B8F542] shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-4 h-4 text-[#777777] shrink-0 mt-0.5" />
                      )}
                      <span className="text-sm leading-snug">{excuse.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Diagnostic Output */}
              <div className="mt-7 pt-6 border-t border-[#F4F1E8]/15 space-y-4">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-[#777777]">ACTUAL NEED:</span>
                  <span className="text-[#F4F1E8] font-bold">0.00%</span>
                </div>

                <div>
                  <div className="flex items-center justify-between font-mono text-xs mb-2">
                    <span className="text-[#B8F542]">IRRATIONAL DESIRE:</span>
                    <span className="text-[#B8F542] font-bold">
                      {clampedDesire}%
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-[#111511] border border-[#F4F1E8]/20 overflow-hidden">
                    <div
                      className="h-full bg-[#B8F542] transition-all duration-500"
                      style={{ width: `${clampedDesire}%` }}
                    />
                  </div>
                </div>

                <div className="bg-[#111511] border border-[#F4F1E8]/15 p-3.5 font-mono text-[11px] leading-relaxed">
                  <span className="text-[#B8F542] font-bold">VERDICT: </span>
                  {clampedDesire >= 70
                    ? 'CRITICAL LUXURY DEFICIENCY. ACQUIRE AN EMPTY GLASS CUBE IMMEDIATELY.'
                    : clampedDesire >= 40
                      ? 'MILD TEMPTATION DETECTED. SCROLL BACK UP AND OVERPAY.'
                      : 'SUSPICIOUSLY RATIONAL. CLICK MORE EXCUSES ABOVE.'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

