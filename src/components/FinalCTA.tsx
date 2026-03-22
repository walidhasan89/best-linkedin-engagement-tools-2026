import { useEffect, useRef } from 'react';

export default function FinalCTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.reveal, .reveal-scale');
    if (!els) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  });

  return (
    <section ref={sectionRef} className="relative py-28 overflow-hidden">
      {/* Background */}
      <div className="orb w-[700px] h-[700px] top-[-200px] left-[50%] translate-x-[-50%] opacity-15" style={{ background: 'radial-gradient(circle, #1d4ed8, transparent 70%)' }} />
      <div className="orb w-[300px] h-[300px] bottom-0 left-[-50px] opacity-10" style={{ background: 'radial-gradient(circle, #3b82f6, transparent 70%)' }} />
      <div className="orb w-[300px] h-[300px] bottom-0 right-[-50px] opacity-10" style={{ background: 'radial-gradient(circle, #1e40af, transparent 70%)' }} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
        <div className="reveal mb-10">
          <div className="badge-new inline-flex mb-6">Start Free Today</div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-5 leading-tight">
            The Best Tool Is the One<br />
            <span className="gradient-text text-glow">You Actually Use</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-4 leading-relaxed">
            Every tool on this list can help you engage more on LinkedIn. But the best LinkedIn engagement tool isn't just the one with the best features — it's the one that's so easy, so fast, and so effective that you actually use it every single day.
          </p>
          <p className="text-slate-300 text-xl font-bold mb-8">That's ReplyChief.</p>

          <div className="glass-card border border-white/10 rounded-2xl p-6 mb-8 max-w-md mx-auto">
            <div className="flex flex-col gap-2 text-sm text-slate-300">
              {[
                { icon: '⚡', text: 'Install in 10 seconds' },
                { icon: '💬', text: 'Generate your first AI comment in 60 seconds' },
                { icon: '📈', text: 'Build a daily engagement habit that transforms your LinkedIn' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3">
                  <span className="text-lg">{item.icon}</span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="reveal flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <a
            href="https://chromewebstore.google.com/detail/replychief-linkedin-ai-co/fmigngdcmjgeojnnocphdnkdlkfeiiig"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-brand btn-shimmer pulse-glow flex items-center gap-3 px-8 py-4 rounded-full text-white font-bold text-base shadow-2xl"
          >
            <svg className="w-5 h-5 relative z-10" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm-1 14l-4-4 1.414-1.414L11 13.172l5.586-5.586L18 9l-7 7z"/>
            </svg>
            <span className="relative z-10">Add ReplyChief to Chrome – Start Free Today</span>
          </a>
        </div>

        <p className="reveal text-slate-600 text-sm">
          Works with Google Chrome and all Chromium-based browsers (Edge, Brave, Arc, Opera). LinkedIn account required. No credit card needed.
        </p>
      </div>
    </section>
  );
}
