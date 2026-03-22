import { useEffect, useRef } from 'react';

const tableData = [
  {
    tool: 'ReplyChief', category: 'AI Comment Generator',
    aiQuality: 5, safety: 5, speed: 5, customization: 5,
    freePlan: '✅ 10/day', lifetime: '✅ $149', price: '$0 (Free)', rating: '5/5',
    featured: true,
  },
  {
    tool: 'Engage AI', category: 'AI Comment Generator',
    aiQuality: 3, safety: 4, speed: 3, customization: 3,
    freePlan: '⚠️ Trial', lifetime: '❌', price: '$29/mo', rating: '3/5',
  },
  {
    tool: 'PowerIn', category: 'Pods + AI Comments',
    aiQuality: 3, safety: 3, speed: 3, customization: 3,
    freePlan: '⚠️ Limited', lifetime: '❌', price: '$19/mo', rating: '3/5',
  },
  {
    tool: 'Taplio', category: 'All-in-One Platform',
    aiQuality: 2, safety: 4, speed: 2, customization: 2,
    freePlan: '❌', lifetime: '❌', price: '$49/mo', rating: '3/5',
  },
  {
    tool: 'CommenTron', category: 'Auto-Commenter',
    aiQuality: 1, safety: 1, speed: 4, customization: 1,
    freePlan: '❌', lifetime: '❌', price: '$15/mo', rating: '2/5',
  },
  {
    tool: 'AuthoredUp', category: 'Post Creation',
    aiQuality: 0, safety: 5, speed: 0, customization: 0,
    freePlan: '✅', lifetime: '❌', price: '$19.95/mo', rating: '3/5*',
  },
  {
    tool: 'Lemlist', category: 'Outreach Platform',
    aiQuality: 2, safety: 3, speed: 2, customization: 2,
    freePlan: '❌', lifetime: '❌', price: '$59/mo', rating: '3/5',
  },
  {
    tool: 'Dux-Soup', category: 'LinkedIn Automation',
    aiQuality: 1, safety: 3, speed: 2, customization: 1,
    freePlan: '⚠️ Limited', lifetime: '❌', price: '$14.99/mo', rating: '2.5/5',
  },
  {
    tool: 'Waalaxy', category: 'Prospecting Platform',
    aiQuality: 2, safety: 3, speed: 2, customization: 2,
    freePlan: '⚠️ Limited', lifetime: '❌', price: '$56/mo', rating: '2.5/5',
  },
  {
    tool: 'Shield', category: 'Analytics',
    aiQuality: 0, safety: 5, speed: 0, customization: 0,
    freePlan: '❌', lifetime: '❌', price: '$25/mo', rating: '3/5*',
  },
];

function MiniStars({ count }: { count: number }) {
  if (count === 0) return <span className="text-slate-600 text-sm">N/A</span>;
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          className={`w-3 h-3 ${i <= count ? 'text-yellow-400' : 'text-slate-700'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function ComparisonTable() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.reveal');
    if (!els) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.05 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  });

  return (
    <section id="comparison" ref={sectionRef} className="relative py-24 section-alt">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="reveal text-center mb-12">
          <div className="badge-new inline-flex mb-4">Side-by-Side</div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Complete Comparison<br />
            <span className="gradient-text">Table</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            All 10 tools evaluated across the metrics that matter most.
          </p>
        </div>

        <div className="reveal table-wrapper rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
          <table className="w-full min-w-[900px] text-sm">
            <thead>
              <tr className="bg-white/5 border-b border-white/10">
                <th className="text-left px-4 py-4 text-slate-400 font-semibold text-xs uppercase tracking-wider">Tool</th>
                <th className="text-left px-4 py-4 text-slate-400 font-semibold text-xs uppercase tracking-wider">Category</th>
                <th className="text-center px-4 py-4 text-slate-400 font-semibold text-xs uppercase tracking-wider">AI Quality</th>
                <th className="text-center px-4 py-4 text-slate-400 font-semibold text-xs uppercase tracking-wider">Safety</th>
                <th className="text-center px-4 py-4 text-slate-400 font-semibold text-xs uppercase tracking-wider">Speed</th>
                <th className="text-center px-4 py-4 text-slate-400 font-semibold text-xs uppercase tracking-wider">Custom.</th>
                <th className="text-center px-4 py-4 text-slate-400 font-semibold text-xs uppercase tracking-wider">Free Plan</th>
                <th className="text-center px-4 py-4 text-slate-400 font-semibold text-xs uppercase tracking-wider">Lifetime</th>
                <th className="text-center px-4 py-4 text-slate-400 font-semibold text-xs uppercase tracking-wider">Price</th>
                <th className="text-center px-4 py-4 text-slate-400 font-semibold text-xs uppercase tracking-wider">Rating</th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, i) => (
                <tr
                  key={row.tool}
                  className={`border-b border-white/5 transition-all duration-200 hover:bg-white/5 ${
                    row.featured ? 'bg-blue-500/8' : i % 2 === 0 ? 'bg-white/2' : ''
                  }`}
                >
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      {row.featured && (
                        <span className="w-5 h-5 rounded-full bg-yellow-400/20 border border-yellow-400/40 flex items-center justify-center text-xs">🏆</span>
                      )}
                      <span className={`font-bold ${row.featured ? 'text-blue-400' : 'text-white'}`}>{row.tool}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-slate-400 text-xs">{row.category}</td>
                  <td className="px-4 py-4 text-center"><MiniStars count={row.aiQuality} /></td>
                  <td className="px-4 py-4 text-center"><MiniStars count={row.safety} /></td>
                  <td className="px-4 py-4 text-center"><MiniStars count={row.speed} /></td>
                  <td className="px-4 py-4 text-center"><MiniStars count={row.customization} /></td>
                  <td className="px-4 py-4 text-center">
                    <span className={`text-sm ${row.freePlan.startsWith('✅') ? 'text-green-400' : row.freePlan.startsWith('⚠️') ? 'text-yellow-400' : 'text-red-400'}`}>
                      {row.freePlan}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <span className={`text-sm ${row.lifetime.startsWith('✅') ? 'text-green-400' : 'text-red-400'}`}>
                      {row.lifetime}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <span className={`text-sm font-semibold ${row.featured ? 'text-blue-400' : 'text-slate-300'}`}>{row.price}</span>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <span className={`font-bold text-sm ${row.featured ? 'text-yellow-400' : 'text-slate-400'}`}>{row.rating}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="reveal text-center text-xs text-slate-600 mt-3">*AuthoredUp and Shield rated for their respective categories, not as commenting tools.</p>
      </div>
    </section>
  );
}
