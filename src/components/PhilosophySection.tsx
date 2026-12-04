import React, { useState } from 'react';
import { PHILOSOPHY_PILLARS } from '../data/products';
import {
  AlertTriangle,
  CheckSquare,
  Square,
  RotateCcw,
  ArrowUpRight,
} from 'lucide-react';

const EXCUSES = [
  { id: 'guests', label: 'I want dinner guests to ask what it does', boost: 28 },
  { id: 'desk', label: 'My desk looks dangerously productive', boost: 24 },
  {
    id: 'money',
    label: 'I have disposable income and poor impulse control',
    boost: 31,
  },
  { id: 'silence', label: 'My current speaker makes too much sound', boost: 17 },
];

export const PhilosophySection: React.FC = () => {
  const [selectedExcuses, setSelectedExcuses] = useState<string[]>(['guests']);

  const toggleExcuse = (id: string) => {
    setSelectedExcuses((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetDiagnostic = () => {
    setSelectedExcuses([]);
  };

  const scrollToCollection = () => {
    const el = document.getElementById('collection');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const irrationalDesire = selectedExcuses.reduce((sum, id) => {
    const found = EXCUSES.find((e) => e.id === id);
    return sum + (found ? found.boost : 0);
  }, 12);

  const clampedDesire = Math.min(irrationalDesire, 100);

  const verdict =
    clampedDesire >= 70
      ? {
          level: 'CRITICAL LUXURY DEFICIENCY',
          text: 'Acquire an empty glass cube immediately. Reasoning has fully collapsed.',
        }
      : clampedDesire >= 40
        ? {
            level: 'MILD TEMPTATION DETECTED',
            text: 'Return to the gallery and overpay for something Swiss-engineered to do nothing.',
          }
        : {
            level: 'SUSPICIOUSLY RATIONAL',
            text: 'Your practical instincts are resisting. Select more excuses above.',
          };

  return (
    <section
      id="philosophy"
      className="scroll-mt-20 relative bg-[#171A18] text-[#F3F0E8] swiss-grid-dark py-24 sm:py-32 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Architectural Manifesto Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-[#F3F0E8]/14">
          <div className="lg:col-span-8">
            <div className="font-mono text-[11px] tracking-[0.2em] text-[#B69A67] mb-5">
              MANIFESTO 02 // ARCHITECTURAL DOCTRINE
            </div>
            <h2 className="font-display font-bold uppercase tracking-[-0.045em] leading-[0.88] text-[clamp(2.5rem,6vw,5.5rem)]">
              THE ARCHITECTURE
              <br />
              <span className="font-serif-editorial italic font-normal lowercase tracking-[-0.02em] text-[#B69A67] pr-3">
                of
              </span>
              <span className="text-[#F3F0E8]">EMPTINESS.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-end">
            <p className="text-[#F3F0E8]/85 text-base sm:text-lg leading-relaxed border-l-2 border-[#B69A67] pl-5">
              Other houses invent fictional problems to justify real price tags.
              We remove the dishonesty and deliver pure, unadulterated
              pointlessness shaped by Swiss architectural discipline.
            </p>
          </div>
        </div>

        {/* Interactive Pillars + Exhibition Console */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-16 items-start">
          {/* Left: 3 Architectural Manifesto Wall Plaques */}
          <div className="lg:col-span-7 divide-y divide-[#F3F0E8]/14 border-y border-[#F3F0E8]/14">
            {PHILOSOPHY_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="group py-9 sm:py-10 grid grid-cols-1 sm:grid-cols-12 gap-5 items-start transition-colors hover:bg-[#F3F0E8]/[0.025] px-3 sm:px-4"
              >
                <div className="sm:col-span-3 flex sm:flex-col items-baseline sm:items-start justify-between gap-2">
                  <span className="font-serif-editorial italic text-5xl sm:text-6xl leading-none text-[#B69A67] transition-transform duration-300 group-hover:translate-x-1">
                    {pillar.number}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-[#C6D0BE]">
                    DOCTRINE
                  </span>
                </div>
                <div className="sm:col-span-9 sm:border-l sm:border-[#F3F0E8]/12 sm:pl-6">
                  <div className="font-mono text-[10px] tracking-[0.18em] text-[#AAA99F] mb-2">
                    {pillar.tag}
                  </div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em] text-[#F3F0E8] group-hover:text-[#B69A67] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-[#F3F0E8]/80 text-sm sm:text-base leading-relaxed max-w-2xl">
                    {pillar.body}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Gallery Diagnostic Console */}
          <div className="lg:col-span-5">
            <div className="relative border border-[#B69A67]/40 bg-[#1E221F] p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              {/* Architectural corner ticks */}
              <div className="pointer-events-none absolute top-2 left-2 w-3 h-3 border-t border-l border-[#B69A67]/60" />
              <div className="pointer-events-none absolute bottom-2 right-2 w-3 h-3 border-b border-r border-[#B69A67]/60" />

              <div className="flex items-start justify-between gap-4 border-b border-[#F3F0E8]/14 pb-4 mb-6">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.18em] text-[#B69A67]">
                    GALLERY CONSOLE // DIAGNOSTIC
                  </div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl tracking-[-0.02em] mt-1">
                    NEED JUSTIFICATION ENGINE
                  </h3>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {selectedExcuses.length > 0 && (
                    <button
                      type="button"
                      onClick={resetDiagnostic}
                      aria-label="Reset diagnostic excuses"
                      title="Reset excuses"
                      className="p-1.5 border border-[#F3F0E8]/20 text-[#AAA99F] hover:text-[#B69A67] hover:border-[#B69A67] transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <AlertTriangle className="w-5 h-5 text-[#B69A67]" />
                </div>
              </div>

              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-[#AAA99F] mb-4">
                <span>SELECT ALL STATEMENTS THAT APPLY:</span>
                <span className="text-[#C6D0BE]">
                  {selectedExcuses.length}/{EXCUSES.length} ACTIVE
                </span>
              </div>

              <div className="space-y-2.5">
                {EXCUSES.map((excuse) => {
                  const active = selectedExcuses.includes(excuse.id);
                  return (
                    <button
                      key={excuse.id}
                      type="button"
                      onClick={() => toggleExcuse(excuse.id)}
                      aria-pressed={active}
                      className={`w-full flex items-start justify-between gap-3 p-3.5 border text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-[#B69A67] bg-[#173D32]/55 text-[#F3F0E8]'
                          : 'border-[#F3F0E8]/15 text-[#F3F0E8]/80 hover:border-[#AAA99F]'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {active ? (
                          <CheckSquare className="w-4 h-4 text-[#B69A67] shrink-0 mt-0.5" />
                        ) : (
                          <Square className="w-4 h-4 text-[#AAA99F] shrink-0 mt-0.5" />
                        )}
                        <span className="text-sm leading-snug">
                          {excuse.label}
                        </span>
                      </div>
                      <span
                        className={`font-mono text-[10px] shrink-0 mt-0.5 ${
                          active ? 'text-[#B69A67]' : 'text-[#AAA99F]'
                        }`}
                      >
                        +{excuse.boost}%
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Diagnostic Output */}
              <div className="mt-7 pt-6 border-t border-[#F3F0E8]/14 space-y-4">
                <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                  <div className="border border-[#F3F0E8]/14 bg-[#171A18] p-3">
                    <div className="text-[10px] text-[#AAA99F] tracking-[0.12em]">
                      ACTUAL NEED
                    </div>
                    <div className="text-base font-bold text-[#F3F0E8] mt-1">
                      0.00%
                    </div>
                  </div>
                  <div className="border border-[#B69A67]/40 bg-[#171A18] p-3">
                    <div className="text-[10px] text-[#B69A67] tracking-[0.12em]">
                      IRRATIONAL DESIRE
                    </div>
                    <div className="text-base font-bold text-[#B69A67] mt-1">
                      {clampedDesire}%
                    </div>
                  </div>
                </div>

                <div>
                  <div className="w-full h-2.5 bg-[#171A18] border border-[#F3F0E8]/18 overflow-hidden">
                    <div
                      className="h-full bg-[#B69A67] transition-all duration-500"
                      style={{ width: `${clampedDesire}%` }}
                    />
                  </div>
                </div>

                <div className="bg-[#171A18] border border-[#F3F0E8]/14 p-4 font-mono text-[11px] leading-relaxed space-y-1.5">
                  <div className="text-[#C6D0BE] font-bold tracking-[0.12em]">
                    VERDICT // {verdict.level}
                  </div>
                  <p className="text-[#F3F0E8]/85">{verdict.text}</p>
                </div>

                <button
                  type="button"
                  onClick={scrollToCollection}
                  className="w-full inline-flex items-center justify-center gap-2 border border-[#F3F0E8]/25 hover:border-[#B69A67] hover:text-[#B69A67] py-3 font-mono text-[10px] tracking-[0.18em] uppercase transition-colors cursor-pointer"
                >
                  <span>RETURN TO EXHIBITION HALL</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
