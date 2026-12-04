import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const METRICS = [
  { value: '$0.00', label: 'R&D INVESTED IN PRACTICAL UTILITY' },
  { value: '100%', label: 'CERTIFIED UNNECESSARY MATERIALS' },
  { value: '0', label: 'REAL-WORLD PROBLEMS SOLVED TO DATE' },
  { value: '14x', label: 'AVG. PACKAGING-TO-PURPOSE RATIO' },
];

const PRESS_QUOTES = [
  {
    issue: 'ISSUE 404 // DESIGN',
    quote:
      '“I paid $1,250 for a sealed cube of air and immediately felt promoted.”',
    source: 'FORBES ABSENT',
  },
  {
    issue: 'AUTUMN ARCHIVE',
    quote:
      '“Finally, a luxury house brave enough to admit their products do nothing.”',
    source: 'VOGUE NOTHING',
  },
  {
    issue: 'REFERENCE AUDIO',
    quote:
      '“The MUTE ONE speaker delivered the cleanest silence I have ever overpaid for.”',
    source: 'HI-FI VOID',
  },
];

export const AboutSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned) return;
    setSubscribedEmail(cleaned);
    setEmail('');
  };

  return (
    <section
      id="about"
      className="scroll-mt-20 relative bg-[#F3F0E8] text-[#171A18] swiss-grid-light py-24 sm:py-32 px-5 sm:px-8 lg:px-12 border-t border-[#171A18]/20"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Top Row: Editorial Monograph Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#171A18]/20">
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <div className="font-mono text-[11px] tracking-[0.2em] text-[#57564F] mb-4">
                MONOGRAPH 03 // ABOUT THE HOUSE
              </div>
              <h2 className="font-display font-bold uppercase tracking-[-0.045em] leading-[0.88] text-[clamp(2.5rem,5.4vw,4.7rem)]">
                ENGINEERED
                <br />
                <span className="font-serif-editorial italic font-normal lowercase tracking-[-0.02em] text-[#173D32] pr-2">
                  to be
                </span>
                <span className="inline-block bg-[#173D32] text-[#F3F0E8] px-3 py-0.5 mt-1">
                  FORGOTTEN.
                </span>
              </h2>
            </div>

            <div className="border-t border-[#171A18]/18 pt-4 font-mono text-[10px] tracking-[0.18em] text-[#57564F] flex items-center justify-between max-w-xs">
              <span>EST. 2026</span>
              <span>BASEL / ZÜRICH</span>
              <span className="text-[#173D32] font-bold">NO UTILITY</span>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-8 lg:border-l lg:border-[#171A18]/15 lg:pl-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-base sm:text-[17px] leading-relaxed text-[#171A18]/85 font-normal">
              <p className="first-letter:font-serif-editorial first-letter:text-5xl first-letter:float-left first-letter:mr-3 first-letter:leading-[0.85] first-letter:text-[#173D32]">
                Founded in 2026 by disillusioned industrial designers and
                recovered minimalists,{' '}
                <strong className="font-semibold text-[#171A18]">
                  THE WORLD&apos;S MOST USELESS COMPANY
                </strong>{' '}
                began with a quiet observation: modern collectors already
                acquire countless objects they never intend to use.
              </p>
              <p>
                We removed the awkward middle step of pretending our artifacts
                are helpful. Every edition is crafted in small batches from
                aerospace titanium, optical borosilicate, and Mongolian
                cashmere—strictly to ensure you feel extraordinary while
                accomplishing nothing.
              </p>
            </div>

            {/* Metrics Monolith */}
            <div className="grid grid-cols-2 sm:grid-cols-4 border border-[#171A18]/25 bg-[#171A18] text-[#F3F0E8]">
              {METRICS.map((m, idx) => (
                <div
                  key={m.label}
                  className={`p-5 ${
                    idx < 2 ? 'border-b sm:border-b-0 border-[#F3F0E8]/14' : ''
                  } ${idx % 2 === 0 ? 'border-r border-[#F3F0E8]/14' : ''} ${
                    idx === 1 ? 'sm:border-r sm:border-[#F3F0E8]/14' : ''
                  }`}
                >
                  <div className="font-display font-bold text-3xl sm:text-4xl text-[#B69A67] tracking-[-0.03em]">
                    {m.value}
                  </div>
                  <div className="font-mono text-[10px] tracking-[0.12em] text-[#AAA99F] mt-2 leading-relaxed">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Press Monograph & Private Dispatch Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-16 items-stretch">
          {/* Critical Acclaim */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-5">
            {PRESS_QUOTES.map((item) => (
              <blockquote
                key={item.source}
                className="border border-[#171A18]/20 bg-[#EAE5DA]/65 p-5 flex flex-col justify-between gap-6 shadow-[0_12px_30px_rgba(23,26,24,0.05)] transition-colors duration-200 hover:border-[#B69A67] hover:bg-[#EAE5DA]"
              >
                <div>
                  <div className="font-mono text-[10px] tracking-[0.16em] text-[#57564F] mb-3">
                    {item.issue}
                  </div>
                  <p className="font-serif-editorial italic text-xl leading-snug text-[#171A18]">
                    {item.quote}
                  </p>
                </div>
                <footer className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#173D32] border-t border-[#171A18]/15 pt-3">
                  — {item.source}
                </footer>
              </blockquote>
            ))}
          </div>

          {/* Waitlist Box */}
          <div className="lg:col-span-5 border border-[#171A18]/20 bg-[#171A18] text-[#F3F0E8] p-7 sm:p-8 flex flex-col justify-between shadow-[0_20px_50px_rgba(23,26,24,0.14)]">
            <div>
              <div className="font-mono text-[10px] tracking-[0.2em] text-[#B69A67] mb-2">
                PRIVATE DISPATCH // THE NOTHING LIST
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em]">
                RECEIVE ZERO VALUE IN YOUR INBOX.
              </h3>
              <p className="text-sm text-[#AAA99F] mt-2.5 mb-6 leading-relaxed">
                Be the first to know when we unveil another limited-edition
                artifact engineered to solve nothing.
              </p>
            </div>

            {subscribedEmail ? (
              <div className="space-y-3">
                <div className="flex items-start gap-3 border border-[#B69A67]/60 bg-[#173D32]/50 p-4 font-mono text-xs text-[#F3F0E8]">
                  <CheckCircle2 className="w-5 h-5 text-[#B69A67] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="font-bold text-[#B69A67]">
                      REGISTERED: {subscribedEmail}
                    </div>
                    <div className="text-[11px] text-[#C6D0BE]">
                      Expect an unnecessary dispatch eventually.
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSubscribedEmail(null)}
                  className="font-mono text-[10px] tracking-[0.16em] text-[#AAA99F] hover:text-[#B69A67] transition-colors cursor-pointer"
                >
                  REGISTER ANOTHER ADDRESS →
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-2.5"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="YOUR.EMAIL@DOMAIN.COM"
                  aria-label="Email address for waitlist"
                  className="flex-1 bg-transparent border border-[#F3F0E8]/25 px-4 py-3 font-mono text-xs text-[#F3F0E8] placeholder:text-[#AAA99F] focus:outline-none focus:border-[#B69A67]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-[#B69A67] text-[#171A18] font-mono font-bold text-xs tracking-[0.15em] px-5 py-3 hover:bg-[#F3F0E8] transition-colors cursor-pointer"
                >
                  <span>SUBSCRIBE</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
