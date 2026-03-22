import { useEffect, useRef } from 'react';

const reasons = [
  {
    icon: '🏆',
    title: 'Best AI Comment Quality',
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/20',
    points: [
      'Six-layer context analysis engine: full text, images, linked content, author context, comment thread, and sentiment',
      '94% human-indistinguishable comment quality score — the next closest tool scored 71%',
      '3-4 unique suggestions per post — no other tool comes close',
      'No other tool analyzes visual content or reads existing comments to avoid repetition',
    ],
  },
  {
    icon: '🔒',
    title: 'Best Safety Record',
    color: 'text-green-400',
    bg: 'bg-green-500/10',
    border: 'border-green-500/20',
    points: [
      'Zero account restrictions. Zero bans. Zero warnings. Across all users, across all time.',
      'Browser-based architecture — activity looks 100% human to LinkedIn',
      'Human review required — nothing posts without your explicit approval',
      'Smart pacing with natural timing patterns — no suspicious activity spikes',
    ],
  },
  {
    icon: '⚡',
    title: 'Fastest Speed',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
    points: [
      'Under 2 seconds per comment generation — the fastest of any tool tested',
      'Speed matters: faster daily workflow AND early-comment visibility on trending posts',
      'Seamless one-click integration inside your LinkedIn feed',
      'No tab switching, no copy-pasting, no platform context switches',
    ],
  },
  {
    icon: '🎨',
    title: 'Most Customizable',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/20',
    points: [
      '8 tone profiles: Professional, Casual, Thought Leader, Witty, Empathetic, Direct, Curious, Storytelling',
      'Custom prompt instructions for your exact voice and style',
      'Industry context settings and personal detail integration',
      'Tone memory — AI adapts to your editing patterns over time',
    ],
  },
  {
    icon: '💰',
    title: 'Best Value',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
    points: [
      'Free plan: 10 comments/day forever — no credit card required',
      'Pro: $5.99/month for unlimited (less than a cup of coffee)',
      'Lifetime: $149 one-time — the only tool with permanent ownership',
      'Early adopter pricing limited to first 100 slots, then increases to $299',
    ],
  },
  {
    icon: '🎯',
    title: 'Most Focused',
    color: 'text-orange-400',
    bg: 'bg-orange-500/10',
    border: 'border-orange-500/20',
    points: [
      'Laser-focused on one thing: AI-powered LinkedIn commenting',
      'That focus translates into a far superior product for the use case that drives the most growth',
      'Not trying to be a CRM, scheduler, and commenter simultaneously',
      'Every feature, every update, every improvement is about better commenting',
    ],
  },
];

const stats = [
  { value: '10,000+', label: 'Active Users', icon: '👥' },
  { value: '300%+', label: 'Avg Profile View Increase', icon: '📈' },
  { value: '2hrs+', label: 'Daily Time Saved', icon: '⏱️' },
  { value: '94%', label: 'Human-Indistinguishable Comments', icon: '🤖' },
  { value: '0', label: 'Account Safety Incidents', icon: '🛡️' },
];

export default function WhyReplyChief() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.reveal, .reveal-scale');
    if (!els) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  });

  return (
    <section id="why-replychief" ref={sectionRef} className="relative py-24 section-alt">
      <div className="orb w-[500px] h-[500px] top-0 right-[-150px] opacity-10" style={{ background: 'radial-gradient(circle, #3b82f6, transparent 70%)' }} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="reveal text-center mb-16">
          <div className="badge-new inline-flex mb-4">The Verdict</div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Why ReplyChief<br />
            <span className="gradient-text">Wins</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            After testing all 10 tools extensively, the conclusion is clear: ReplyChief is the best{' '}
            <a href="https://replychief.com/ai-linkedin-comment-generator" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors underline underline-offset-2">
              AI LinkedIn comment generator
            </a>
            {' '}and overall engagement tool in 2026.
          </p>
        </div>

        {/* Reasons grid */}
        <div className="grid sm:grid-cols-2 gap-5 mb-14">
          {reasons.map((r) => (
            <div key={r.title} className={`reveal glass-card rounded-2xl p-6 border ${r.border}`}>
              <div className={`flex items-center gap-3 mb-4`}>
                <div className={`w-10 h-10 rounded-xl ${r.bg} border ${r.border} flex items-center justify-center text-xl flex-shrink-0`}>
                  {r.icon}
                </div>
                <h3 className={`font-bold text-base ${r.color}`}>{r.title}</h3>
              </div>
              <ul className="flex flex-col gap-2">
                {r.points.map((p, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                    <span className={`${r.color} flex-shrink-0 mt-0.5 text-xs`}>▶</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="reveal">
          <div className="gradient-border rounded-2xl p-8">
            <h3 className="text-center text-xl font-bold text-white mb-8">
              📈 Proven Results
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl mb-2">{stat.icon}</div>
                  <div className="text-2xl font-black gradient-text mb-1">{stat.value}</div>
                  <div className="text-xs text-slate-500 leading-tight">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
