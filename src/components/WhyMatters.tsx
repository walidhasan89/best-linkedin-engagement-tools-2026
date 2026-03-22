import { useEffect, useRef } from 'react';

const feedStats = [
  { icon: '📈', text: 'Professionals who prioritize commenting see <strong>2-3x faster network growth</strong> than those focused solely on posting' },
  { icon: '👁️', text: 'Comments on high-visibility posts generate <strong>more profile views per minute</strong> than any other LinkedIn activity' },
  { icon: '💬', text: 'Warm outreach preceded by comment engagement converts at <strong>5-8x the rate</strong> of cold DMs' },
  { icon: '🔮', text: 'LinkedIn\'s 2026 algorithm <strong>surfaces "top comments"</strong> with their own organic reach — independent of the original post' },
  { icon: '🤝', text: 'Creator collaborations, speaking invitations, and job offers increasingly <strong>originate from comment-section</strong> interactions' },
];

const aiCapabilities = [
  'Read and comprehend full text, images, and context of any LinkedIn post',
  'Generate unique, contextually relevant comments referencing specific points',
  'Match your personal tone and voice so comments sound authentically like you',
  'Produce multiple comment options with different angles and approaches',
  'Learn from your editing patterns and improve suggestions over time',
  'Avoid detectable AI patterns that flag content as machine-generated',
];

export default function WhyMatters() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-scale');
    if (!els) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  });

  return (
    <section id="why-matters" ref={sectionRef} className="relative py-24 section-alt">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* H2 */}
        <div className="reveal text-center mb-16">
          <div className="badge-new inline-flex mb-4">Why Tools Matter</div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Why LinkedIn Engagement<br />
            <span className="gradient-text">Tools Matter</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Two seismic shifts have reshaped how professionals grow on LinkedIn in 2026.
          </p>
        </div>

        {/* Shift 1 */}
        <div className="reveal mb-16">
          <div className="gradient-border p-8 rounded-2xl">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">📱</span>
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  The Shift from DMs to In-Feed Engagement
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  LinkedIn's inbox has become a graveyard of unread sales pitches. The average professional receives <span className="text-white font-semibold">15-30 unsolicited messages per week</span>. Response rates on cold InMails have plummeted below 5%.
                </p>
              </div>
            </div>

            <div className="bg-white/5 rounded-xl p-5 mb-6 border border-white/5">
              <p className="text-slate-300 font-semibold text-lg mb-4">
                📊 The data backs it up — in-feed commenting is the new frontier:
              </p>
              <ul className="flex flex-col gap-3">
                {feedStats.map((stat, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-xl flex-shrink-0 mt-0.5">{stat.icon}</span>
                    <p
                      className="text-slate-300 text-sm leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: stat.text }}
                    />
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-5">
              <p className="text-blue-300 font-semibold text-sm">
                💡 The shift is clear: the professionals growing fastest on LinkedIn aren't sending the most messages — they're showing up in the most <em>conversations</em>. But showing up consistently takes enormous time and mental energy. That's why a{' '}
                <a href="https://replychief.com/linkedin-engagement-chrome-extension" target="_blank" rel="noopener noreferrer" className="text-blue-300 hover:text-white transition-colors underline underline-offset-2">LinkedIn engagement Chrome extension</a>
                {' '}has gone from "nice to have" to <strong>essential infrastructure</strong> for any serious LinkedIn professional.
              </p>
            </div>
          </div>
        </div>

        {/* Shift 2 */}
        <div className="reveal">
          <div className="gradient-border p-8 rounded-2xl">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">🤖</span>
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  AI Is Changing How We Engage
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  Before AI, engagement tools were simple automation bots — auto-like, auto-comment with "Great insight!" — dangerous and counterproductive. AI-powered tools in 2026 are a <span className="text-white font-semibold">completely different category</span>.
                </p>
              </div>
            </div>

            <p className="text-slate-300 font-semibold mb-4">Modern AI engagement tools can:</p>
            <div className="grid sm:grid-cols-2 gap-3">
              {aiCapabilities.map((cap, i) => (
                <div key={i} className="flex items-start gap-3 bg-white/5 rounded-xl p-4 border border-white/5">
                  <div className="w-5 h-5 rounded-full bg-blue-500/30 border border-blue-500/50 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-blue-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">{cap}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-xl p-5">
              <p className="text-slate-300 text-sm leading-relaxed">
                The result is a new class of tool that delivers the <span className="text-white font-bold">quality of manual commenting at the speed and scale of automation</span> — without the risks of traditional bots. Modern{' '}
                <a href="https://replychief.com/linkedin-ai-reply-suggestions" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors underline underline-offset-2">LinkedIn AI reply suggestions</a>
                {' '}are now indistinguishable from hand-written comments 94% of the time. But not all AI tools are created equal. That's exactly what this comparison is designed to help you evaluate.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
