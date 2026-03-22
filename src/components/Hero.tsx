import { useEffect, useRef } from 'react';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (el) setTimeout(() => el.classList.add('visible'), 100);

    const sub = subRef.current;
    if (sub) setTimeout(() => sub.classList.add('visible'), 400);
  }, []);

  return (
    <>
      {/* ── BANNER SECTION ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16">
        {/* Background orbs */}
        <div className="orb w-[600px] h-[600px] top-[-200px] left-[-200px] opacity-20" style={{ background: 'radial-gradient(circle, #1d4ed8, transparent 70%)' }} />
        <div className="orb w-[500px] h-[500px] top-[-100px] right-[-150px] opacity-15" style={{ background: 'radial-gradient(circle, #3b82f6, transparent 70%)' }} />
        <div className="orb w-[800px] h-[400px] bottom-[-100px] left-[50%] translate-x-[-50%] opacity-10" style={{ background: 'radial-gradient(circle, #1e40af, transparent 70%)' }} />

        <div ref={heroRef} className="reveal relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center pt-[50px]">
          {/* Launch badge */}
          <div className="flex justify-center mb-8">
            <div className="badge-new animate-pulse">
              🚀 Just Launched — AI-Powered LinkedIn Comments
            </div>
          </div>

          {/* H1 */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight mb-6">
            <span className="text-white">Best LinkedIn Engagement</span><br />
            <span className="gradient-text text-glow">Tools in 2026</span><br />
            <span className="text-slate-300 text-3xl sm:text-4xl lg:text-5xl font-bold">(Expert Comparison)</span>
          </h1>

          {/* Short punchy subheading */}
          <p className="text-slate-300 text-xl sm:text-2xl font-semibold max-w-2xl mx-auto mb-4 leading-snug">
            We tested every tool. Ranked them honestly. One stood out.
          </p>
          <p className="text-slate-500 text-base sm:text-lg max-w-xl mx-auto mb-12 leading-relaxed">
            AI quality · Account safety · Speed · Customization · Real-world results
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://chromewebstore.google.com/detail/replychief-linkedin-ai-co/fmigngdcmjgeojnnocphdnkdlkfeiiig"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brand btn-shimmer pulse-glow flex items-center gap-2 px-8 py-4 rounded-full text-white font-bold text-base shadow-2xl"
            >
              <svg className="w-5 h-5 relative z-10" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z"/></svg>
              <span className="relative z-10">Try ReplyChief Free</span>
            </a>
            <button
              onClick={() => {
                const el = document.querySelector('#top-tools');
                if (el) {
                  const top = el.getBoundingClientRect().top + window.scrollY - 80;
                  window.scrollTo({ top, behavior: 'smooth' });
                }
              }}
              className="flex items-center gap-2 px-8 py-4 rounded-full text-slate-300 font-semibold text-base border border-white/10 hover:border-blue-500/40 hover:text-white hover:bg-white/5 transition-all duration-300"
            >
              See Full Comparison
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="text-xs text-slate-500 font-medium uppercase tracking-widest">Scroll</span>
          <div className="w-0.5 h-8 bg-gradient-to-b from-blue-500 to-transparent rounded-full animate-pulse" />
        </div>
      </section>

      {/* ── BELOW-BANNER CONTEXT STRIP ── */}
      <section className="relative py-20 overflow-hidden">
        {/* subtle divider glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

        <div ref={subRef} className="reveal relative z-10 max-w-4xl mx-auto px-4 sm:px-6">

          {/* Intro paragraphs */}
          <div className="text-center mb-12">
            <p className="text-slate-300 text-lg sm:text-xl max-w-3xl mx-auto mb-5 leading-relaxed">
              The LinkedIn engagement landscape has exploded. Dozens of tools now promise to help you comment faster, engage smarter, and grow your network on autopilot. But which ones actually deliver — and which ones will get your account banned?
            </p>
            <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              We've tested, compared, and ranked the top{' '}
              <a href="https://replychief.com/ai-linkedin-comment-generator" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors underline underline-offset-2">
                AI LinkedIn comment generators
              </a>
              {' '}and engagement tools for 2026 — evaluating each on AI quality, safety, speed, customization, pricing, and real-world results. Already know what you need?{' '}
              <a href="https://replychief.com/free-linkedin-comment-generator" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors underline underline-offset-2">
                Start with a free LinkedIn comment generator
              </a>
              {' '}and see the difference instantly.
            </p>
          </div>

          {/* Spoiler callout */}
          <div className="flex justify-center mb-14">
            <div className="inline-flex items-center gap-4 glass-card rounded-2xl px-8 py-5 max-w-xl w-full justify-center">
              <span className="text-3xl">🏆</span>
              <p className="text-slate-300 text-base sm:text-lg font-medium leading-snug">
                <span className="text-white font-bold">Spoiler:</span> there's a clear winner.<br />
                <span className="text-slate-400 text-sm">We'll let the comparison speak for itself.</span>
              </p>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { value: '10,000+', label: 'Active Users', icon: '👥' },
              { value: '300%+',   label: 'Avg Profile Growth', icon: '📈' },
              { value: '2hrs+',   label: 'Daily Time Saved', icon: '⚡' },
              { value: '0',       label: 'Account Bans', icon: '🔒' },
            ].map((stat) => (
              <div key={stat.label} className="glass-card rounded-2xl p-5 text-center hover:scale-105 transition-transform duration-300">
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div className="text-2xl font-black gradient-text mb-1">{stat.value}</div>
                <div className="text-xs text-slate-500 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}
