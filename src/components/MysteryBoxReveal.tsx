import React, { useEffect, useState } from 'react';
import { Lock, Sparkles, RotateCcw } from 'lucide-react';
import { RevealedMysteryBox } from '../data/mysteryBox';

interface MysteryBoxRevealProps {
  boxes: RevealedMysteryBox[];
  animateOnMount: boolean;
}

type RevealPhase = 'sealing' | 'unlocking' | 'revealed';

export const MysteryBoxReveal: React.FC<MysteryBoxRevealProps> = ({
  boxes,
  animateOnMount,
}) => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [phase, setPhase] = useState<RevealPhase>(
    animateOnMount ? 'sealing' : 'revealed'
  );
  const [playKey, setPlayKey] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!animateOnMount && playKey === 0) {
      setPhase('revealed');
      return;
    }
    if (prefersReducedMotion) {
      setPhase('revealed');
      return;
    }

    setPhase('sealing');
    const t1 = window.setTimeout(() => setPhase('unlocking'), 550);
    const t2 = window.setTimeout(() => setPhase('revealed'), 1250);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [animateOnMount, playKey, prefersReducedMotion]);

  if (boxes.length === 0) return null;

  return (
    <section
      aria-label="Mystery Box Reveal"
      className="no-print border border-[#B69A67]/50 bg-[#171A18] p-5 sm:p-6 space-y-4 shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#F3F0E8]/14">
        <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.18em] text-[#B69A67]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>
            MYSTERY VAULT UNBOXING // {boxes.length}{' '}
            {boxes.length === 1 ? 'BOX' : 'BOXES'}
          </span>
        </div>

        {phase === 'revealed' && !prefersReducedMotion && (
          <button
            type="button"
            onClick={() => setPlayKey((k) => k + 1)}
            className="inline-flex items-center gap-1.5 border border-[#F3F0E8]/20 px-2.5 py-1 font-mono text-[9px] tracking-[0.15em] text-[#AAA99F] hover:text-[#B69A67] hover:border-[#B69A67] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>REPLAY REVEAL</span>
          </button>
        )}
      </div>

      {phase !== 'revealed' ? (
        <div
          data-testid="mystery-unboxing-stage"
          className="relative overflow-hidden border border-[#B69A67]/40 bg-[#121513] py-10 px-6 text-center space-y-4"
        >
          <div className="mystery-scan-beam pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-[#B69A67]/20 to-transparent" />

          <div className="mx-auto w-14 h-14 border border-[#B69A67] bg-[#171A18] flex items-center justify-center mystery-vault-pulse">
            <Lock className="w-6 h-6 text-[#B69A67]" />
          </div>

          <div className="space-y-1">
            <div className="font-mono text-[10px] tracking-[0.22em] text-[#B69A67]">
              {phase === 'sealing'
                ? 'BREAKING HERMETIC SEAL...'
                : 'DECLASSIFYING RANDOM EXHIBIT...'}
            </div>
            <p className="font-serif-editorial italic text-lg text-[#F3F0E8]/85">
              Preparing {boxes.length}{' '}
              {boxes.length === 1 ? 'unnecessary reveal' : 'unnecessary reveals'}
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {boxes.map((box, idx) => (
            <div
              key={box.boxId}
              data-testid={`mystery-reveal-box-${box.boxNumber}`}
              style={{
                animationDelay: prefersReducedMotion ? '0ms' : `${idx * 90}ms`,
              }}
              className="mystery-card-reveal border border-[#B69A67]/45 bg-[#1E221F] p-3.5 flex flex-col sm:flex-row sm:items-center gap-4"
            >
              <div className="w-16 h-16 flex items-center justify-center bg-[#141715] border border-[#F3F0E8]/15 shrink-0">
                <img
                  src={box.product.image}
                  alt={box.product.name}
                  className="max-w-[85%] max-h-[85%] w-auto h-auto object-contain"
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[9px] tracking-[0.16em]">
                  <span className="bg-[#B69A67] text-[#171A18] px-1.5 py-0.5 font-bold">
                    BOX #{String(box.boxNumber).padStart(2, '0')}
                  </span>
                  <span className="text-[#C6D0BE]">{box.product.sku}</span>
                  <span className="text-[#AAA99F]">· {box.product.edition}</span>
                </div>
                <h4 className="font-display font-bold text-base sm:text-lg tracking-[-0.02em] text-[#F3F0E8] mt-1">
                  {box.product.name}
                </h4>
                <p className="font-serif-editorial italic text-sm text-[#C6D0BE]">
                  {box.product.subtitle}
                </p>
              </div>

              <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1.5 shrink-0 font-mono">
                <span className="bg-[#171A18] border border-[#F3F0E8]/20 text-[#B69A67] text-[9px] font-bold tracking-[0.14em] px-2 py-0.5">
                  UTILITY {box.product.usefulnessScore}
                </span>
                <span className="text-[10px] text-[#AAA99F]">
                  MYSTERY TARIFF ₹199
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
