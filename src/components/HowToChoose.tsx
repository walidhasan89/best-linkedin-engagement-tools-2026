import { useEffect, useRef } from 'react';

const safetyTiers = [
  { tier: 'Safest', tools: 'ReplyChief, AuthoredUp, Shield', risk: 'Virtually zero risk', color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/20' },
  { tier: 'Safe', tools: 'Engage AI, Taplio', risk: 'Low risk with proper use', color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
  { tier: 'Moderate', tools: 'PowerIn, Dux-Soup', risk: 'Some risk factors present', color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/20' },
  { tier: 'Caution', tools: 'Lemlist, Waalaxy', risk: 'Cloud-based LinkedIn actions carry risk', color: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/20' },
  { tier: 'High Risk', tools: 'CommenTron', risk: 'Significant risk — not recommended', color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20' },
];

const pricingData = [
  { tool: 'ReplyChief Free', monthly: '$0', perDay: '10', cost: '$0.00' },
  { tool: 'ReplyChief Pro', monthly: '$5.99', perDay: 'Unlimited', cost: '~$0.01' },
  { tool: 'ReplyChief Lifetime', monthly: '$149 one-time', perDay: 'Unlimited forever', cost: 'Approaches $0' },
  { tool: 'Engage AI', monthly: '$29', perDay: 'Varies', cost: '~$0.05-0.10' },
  { tool: 'PowerIn', monthly: '$19', perDay: 'Varies', cost: '~$0.03-0.06' },
  { tool: 'Taplio', monthly: '$49', perDay: 'Limited', cost: '~$0.15-0.30' },
  { tool: 'CommenTron', monthly: '$15', perDay: 'Bulk (risky)', cost: '~$0.01 (high risk)' },
];

export default function HowToChoose() {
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
    <section id="how-to-choose" ref={sectionRef} className="relative py-24">
      <div className="orb w-[400px] h-[400px] bottom-[100px] left-[-100px] opacity-10" style={{ background: 'radial-gradient(circle, #1d4ed8, transparent 70%)' }} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="reveal text-center mb-16">
          <div className="badge-new inline-flex mb-4">Decision Guide</div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            How to Choose the<br />
            <span className="gradient-text">Right Tool</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Three critical factors to evaluate when selecting a LinkedIn engagement tool.
          </p>
        </div>

        {/* Factor 1 */}
        <div className="reveal mb-10">
          <div className="gradient-border p-8 rounded-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center font-black text-blue-400 text-lg">1</div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">Chrome Extension vs. Cloud-Based</h3>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              This is the <span className="text-white font-semibold">single most important decision</span> you'll make. It affects your account safety, workflow efficiency, and the quality of your engagement.
            </p>

            <div className="grid sm:grid-cols-2 gap-5">
              <div className="bg-green-500/8 border border-green-500/20 rounded-xl p-5">
                <h4 className="text-green-400 font-bold text-sm mb-3 flex items-center gap-2">
                  ✅ Chrome Extension Tools
                  <span className="text-xs font-normal text-green-500/80">(ReplyChief, Engage AI)</span>
                </h4>
                <p className="text-slate-400 text-xs leading-relaxed mb-4">
                  Run locally inside your browser. All activity comes from your own browser session — your IP address, your cookies, your normal browsing patterns. From LinkedIn's perspective, you're just a human using Chrome.
                </p>
                <ul className="flex flex-col gap-1.5">
                  {['Virtually undetectable by LinkedIn', 'No credential sharing required', 'Activity from your own IP address', 'Seamless LinkedIn feed integration', 'Real-time context analysis', 'Faster, smoother workflow'].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-green-300">
                      <span className="text-green-500">✅</span>{item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-red-500/8 border border-red-500/20 rounded-xl p-5">
                <h4 className="text-red-400 font-bold text-sm mb-3 flex items-center gap-2">
                  ❌ Cloud-Based Tools
                  <span className="text-xs font-normal text-red-500/80">(CommenTron, Waalaxy)</span>
                </h4>
                <p className="text-slate-400 text-xs leading-relaxed mb-4">
                  Access your LinkedIn account from remote servers. They log in as you from data centers — often shared IP addresses known to LinkedIn as automation sources.
                </p>
                <ul className="flex flex-col gap-1.5">
                  {['LinkedIn actively monitors cloud automation', 'Data center IPs are flagged', 'Multiple accounts create correlation patterns', 'Detectable behavioral differences', 'Account restrictions commonly reported', 'Must share credentials/session tokens'].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-red-300">
                      <span className="text-red-500">❌</span>{item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-5 bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
              <p className="text-blue-300 text-sm font-semibold">
                🔒 Our strong recommendation: <span className="text-white">Always choose a browser-based Chrome extension over a cloud-based platform.</span> The safety difference is fundamental and non-negotiable. Learn more about{' '}
                <a href="https://replychief.com/linkedin-comment-automation-tool" target="_blank" rel="noopener noreferrer" className="text-blue-300 hover:text-white transition-colors underline underline-offset-2">
                  safe LinkedIn comment automation tools
                </a>
                {' '}and why architecture matters.
              </p>
            </div>
          </div>
        </div>

        {/* Factor 2 */}
        <div className="reveal mb-10">
          <div className="glass-card p-8 rounded-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center font-black text-blue-400 text-lg">2</div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">Safety & LinkedIn Compliance</h3>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              {[
                { icon: '👁️', title: 'Human Review Before Posting', desc: 'Tools that auto-post without review create both account safety risk and reputation risk. Always require human approval before any comment goes live.' },
                { icon: '⏱️', title: 'Smart Pacing', desc: 'Commenting on 30 posts in 5 minutes is an obvious automation signal. Tools with smart pacing distribute activity naturally with randomized intervals.' },
                { icon: '🔢', title: 'Daily Limits', desc: 'LinkedIn has known activity thresholds. Tools that let you blast unlimited comments without guardrails are putting your account at risk.' },
                { icon: '📊', title: 'Track Record', desc: 'Research how many users have reported account restrictions. ReplyChief has zero reported restrictions. Others have varying — and concerning — records.' },
              ].map((item) => (
                <div key={item.title} className="bg-white/3 border border-white/8 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg">{item.icon}</span>
                    <h4 className="text-white font-semibold text-sm">{item.title}</h4>
                  </div>
                  <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <h4 className="text-white font-bold text-sm mb-4">Safety Ranking of Compared Tools:</h4>
            <div className="flex flex-col gap-2">
              {safetyTiers.map((tier) => (
                <div key={tier.tier} className={`flex flex-wrap items-center gap-3 ${tier.bg} ${tier.border} border rounded-xl px-4 py-3`}>
                  <span className={`font-bold text-sm w-20 flex-shrink-0 ${tier.color}`}>{tier.tier}</span>
                  <span className="text-white font-medium text-sm flex-1">{tier.tools}</span>
                  <span className={`text-xs ${tier.color}`}>{tier.risk}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Factor 3 */}
        <div className="reveal">
          <div className="glass-card p-8 rounded-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center font-black text-blue-400 text-lg">3</div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">Pricing & Value</h3>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              The cheapest option isn't always the best value — and the most expensive option often isn't worth the premium. Consider what you're really paying for: time saved, comment quality, account safety, and long-term value.
            </p>

            <div className="table-wrapper rounded-xl overflow-hidden border border-white/8 mb-6">
              <table className="w-full min-w-[500px] text-sm">
                <thead>
                  <tr className="bg-white/5 border-b border-white/10">
                    <th className="text-left px-4 py-3 text-slate-400 font-semibold text-xs uppercase tracking-wider">Tool</th>
                    <th className="text-center px-4 py-3 text-slate-400 font-semibold text-xs uppercase tracking-wider">Monthly Cost</th>
                    <th className="text-center px-4 py-3 text-slate-400 font-semibold text-xs uppercase tracking-wider">Comments/Day</th>
                    <th className="text-center px-4 py-3 text-slate-400 font-semibold text-xs uppercase tracking-wider">Cost per Comment</th>
                  </tr>
                </thead>
                <tbody>
                  {pricingData.map((row, i) => (
                    <tr key={row.tool} className={`border-b border-white/5 ${i < 3 ? 'bg-blue-500/5' : i % 2 === 0 ? 'bg-white/2' : ''}`}>
                      <td className={`px-4 py-3 font-semibold ${i < 3 ? 'text-blue-300' : 'text-slate-300'}`}>{row.tool}</td>
                      <td className="px-4 py-3 text-center text-slate-300 text-xs">{row.monthly}</td>
                      <td className="px-4 py-3 text-center text-slate-300 text-xs">{row.perDay}</td>
                      <td className={`px-4 py-3 text-center font-semibold text-xs ${i < 3 ? 'text-green-400' : 'text-slate-400'}`}>{row.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-yellow-500/8 border border-yellow-500/20 rounded-xl p-5">
              <p className="text-yellow-300 font-semibold text-sm mb-2">⚠️ Hidden Costs to Consider</p>
              <ul className="flex flex-col gap-2">
                {[
                  'Account ban recovery: A LinkedIn account with 5,000+ connections is worth tens of thousands in career value',
                  'Reputation damage: Generic AI comments damage your personal brand — cheap tools cost you credibility',
                  'Switching costs: Starting with the right tool from day one saves time and frustration',
                ].map((item) => (
                  <li key={item} className="text-xs text-yellow-200/70 flex items-start gap-2">
                    <span className="flex-shrink-0">•</span>{item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
