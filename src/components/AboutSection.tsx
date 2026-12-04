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
    quote:
      '“I paid $1,250 for a sealed cube of air and immediately felt promoted.”',
    source: 'FORBES ABSENT',
  },
  {
    quote:
      '“Finally, a luxury house brave enough to admit their products do nothing.”',
    source: 'VOGUE NOTHING',
  },
  {
    quote:
      '“The MUTE ONE speaker delivered the cleanest silence I have ever overpaid for.”',
    source: 'HI-FI VOID',
  },
];

export const AboutSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section
      id="about"
      className="relative bg-[#F4F1E8] text-[#111511] swiss-grid-light py-24 sm:py-32 px-5 sm:px-8 lg:px-12 border-t border-[#111511]"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Top Row: Story + Asymmetric Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#111511]">
          <div className="lg:col-span-5">
            <div className="font-mono text-[11px] tracking-[0.2em] text-[#777777] mb-4">
              DOSSIER 03 // ABOUT THE HOUSE
            </div>
            <h2 className="font-display font-bold uppercase tracking-[-0.045em] leading-[0.9] text-[clamp(2.6rem,5.5vw,4.8rem)]">
              ENGINEERED
              <br />
              TO BE
              <br />
              <span className="bg-[#B8F542] px-2">FORGOTTEN.</span>
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="space-y-5 text-base sm:text-xl leading-relaxed text-[#111511]/85 font-normal">
              <p>
                Founded in 2026 by disillusioned industrial designers and
                recovered minimalists,{' '}
                <strong className="font-bold text-[#111511]">
                  THE WORLD&apos;S MOST USELESS COMPANY
                </strong>{' '}
                began with a radical observation: modern consumers already buy
                countless things they never use.
              </p>
              <p>
                We simply removed the awkward middle step of pretending our
                products are helpful. Every edition is meticulously crafted in
                small batches from aerospace titanium, optical borosilicate, and
                pure Mongolian cashmere—strictly to ensure you feel extraordinary
                while accomplishing nothing.
              </p>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 border border-[#111511] bg-[#111511] text-[#F4F1E8]">
              {METRICS.map((m, idx) => (
                <div
                  key={m.label}
                  className={`p-5 ${
                    idx < METRICS.length - 1
                      ? 'border-b sm:border-b-0 sm:border-r border-[#F4F1E8]/15'
                      : ''
                  }`}
                >
                  <div className="font-display font-bold text-3xl sm:text-4xl text-[#B8F542] tracking-[-0.03em]">
                    {m.value}
                  </div>
                  <div className="font-mono text-[9px] tracking-[0.14em] text-[#F4F1E8]/70 mt-2 leading-relaxed">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Press & Waitlist Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-16 items-start">
          {/* Critical Acclaim */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {PRESS_QUOTES.map((item) => (
              <blockquote
                key={item.source}
                className="border border-[#111511] bg-[#F4F1E8] p-5 flex flex-col justify-between gap-6 shadow-[5px_5px_0px_#111511]"
              >
                <p className="text-sm sm:text-base font-medium leading-snug text-[#111511]">
                  {item.quote}
                </p>
                <footer className="font-mono text-[10px] tracking-[0.18em] text-[#777777] border-t border-[#111511]/15 pt-3">
                  — {item.source}
                </footer>
              </blockquote>
            ))}
          </div>

          {/* Waitlist Box */}
          <div className="lg:col-span-5 border border-[#111511] bg-[#111511] text-[#F4F1E8] p-7 sm:p-8">
            <div className="font-mono text-[10px] tracking-[0.2em] text-[#B8F542] mb-2">
              PRIVATE DISPATCH // THE NOTHING LIST
            </div>
            <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em]">
              RECEIVE ZERO VALUE IN YOUR INBOX.
            </h3>
            <p className="text-sm text-[#F4F1E8]/70 mt-2 mb-6">
              Be the first to know when we release another limited-edition
              object that solves nothing.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-3 border border-[#B8F542] bg-[#B8F542]/10 p-4 font-mono text-xs text-[#B8F542]">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>
                  REGISTERED. EXPECT AN UNNECESSARY EMAIL EVENTUALLY.
                </span>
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
                  className="flex-1 bg-transparent border border-[#F4F1E8]/30 px-4 py-3 font-mono text-xs text-[#F4F1E8] placeholder:text-[#777777] focus:outline-none focus:border-[#B8F542]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-[#B8F542] text-[#111511] font-mono font-bold text-xs tracking-[0.15em] px-5 py-3 hover:bg-[#F4F1E8] transition-colors cursor-pointer"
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

