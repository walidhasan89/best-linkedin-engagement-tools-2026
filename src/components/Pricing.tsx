import { useEffect, useRef, useState } from 'react';

const monthlyPro = 5.99;
const yearlyPro = 59;
const yearlySaving = ((monthlyPro * 12) - yearlyPro).toFixed(2); // $12.88
const yearlySavingPct = Math.round(((monthlyPro * 12 - yearlyPro) / (monthlyPro * 12)) * 100); // 18%

const getPlans = (billing: 'monthly' | 'yearly') => [
  {
    name: 'Free',
    price: '$0',
    period: 'Forever',
    subPeriod: null,
    tagline: 'Perfect for trying out',
    features: [
      '10 comments/day',
      '5 basic tones',
      '1 device',
      'Basic support',
      'Full contextual AI analysis',
      'Human review before every comment',
      'No credit card required',
    ],
    cta: 'Start Free — Add ReplyChief to Chrome',
    href: 'https://chromewebstore.google.com/detail/replychief-linkedin-ai-co/fmigngdcmjgeojnnocphdnkdlkfeiiig',
    featured: false,
    badge: null,
    savingBadge: null,
  },
  {
    name: 'Pro',
    price: billing === 'monthly' ? '$5.99' : '$4.92',
    period: billing === 'monthly' ? '/month' : '/month',
    subPeriod: billing === 'monthly' ? null : `Billed $${yearlyPro}/year — Save $${yearlySaving} (${yearlySavingPct}%)`,
    tagline: 'For professionals ready to scale',
    features: [
      'Everything in Free, plus:',
      'Unlimited comments — no daily cap',
      'All 8 tones (Professional, Casual, Thought Leader, Witty, Empathetic, Direct, Curious, Storytelling)',
      '2 devices — seamless across work setups',
      'Priority support',
      'Advanced personalization — custom voice, industry context, multiple profiles',
      'Tone memory — AI adapts to your preferences',
      'Image & carousel analysis — full visual content comprehension',
    ],
    cta: billing === 'monthly' ? 'Get Pro — $5.99/month' : `Get Pro — $${yearlyPro}/year`,
    href: 'https://chromewebstore.google.com/detail/replychief-linkedin-ai-co/fmigngdcmjgeojnnocphdnkdlkfeiiig',
    featured: false,
    badge: null,
    savingBadge: billing === 'yearly' ? `Save $${yearlySaving}` : null,
  },
  {
    name: 'Lifetime',
    price: '$149',
    period: 'One-Time',
    subPeriod: 'No monthly fees. No renewals. Ever.',
    tagline: 'The ultimate LinkedIn engagement investment',
    features: [
      'Everything in Pro, plus:',
      'Unlimited forever — no monthly fees, no renewals',
      'All future updates included at no extra cost',
      '5 devices — your engagement engine everywhere',
      'Lifetime priority support',
      'All future features — early access',
      'VIP access — exclusive betas, founder channel',
      'Priority feature requests',
    ],
    cta: 'Claim Lifetime — $149 (Limited Slots)',
    href: 'https://chromewebstore.google.com/detail/replychief-linkedin-ai-co/fmigngdcmjgeojnnocphdnkdlkfeiiig',
    featured: true,
    badge: '⭐ Most Popular',
    savingBadge: null,
  },
];

const guarantees = [
  { icon: '🔒', text: '30-day money-back guarantee — full refund, no questions asked' },
  { icon: '🔄', text: 'Cancel anytime — no contracts (Free and Pro)' },
  { icon: '💳', text: 'Secure payment via Stripe' },
  { icon: '🛡️', text: 'Enterprise-grade privacy — zero data storage' },
];

export default function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');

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

  const plans = getPlans(billing);

  return (
    <section id="pricing" ref={sectionRef} className="relative py-24">
      <div className="orb w-[600px] h-[600px] bottom-0 left-[50%] translate-x-[-50%] opacity-10" style={{ background: 'radial-gradient(circle, #1d4ed8, transparent 70%)' }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="reveal text-center mb-10">
          <div className="badge-new inline-flex mb-4">Simple Pricing</div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Try ReplyChief<br />
            <span className="gradient-text">Free</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Simple, transparent pricing. Choose the plan that fits your needs. Upgrade or cancel anytime.
            Looking for a{' '}
            <a href="https://replychief.com/free-linkedin-comment-generator" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors underline underline-offset-2">
              free LinkedIn comment generator
            </a>
            ? Our Free plan has you covered — forever.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="reveal flex items-center justify-center mb-10">
          <div className="relative flex items-center bg-white/5 border border-white/10 rounded-full p-1 gap-1">
            <button
              onClick={() => setBilling('monthly')}
              className={`relative px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                billing === 'monthly'
                  ? 'btn-brand text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBilling('yearly')}
              className={`relative px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${
                billing === 'yearly'
                  ? 'btn-brand text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Yearly
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full transition-all duration-300 ${
                billing === 'yearly'
                  ? 'bg-white/20 text-white'
                  : 'bg-green-500/20 text-green-400'
              }`}>
                Save {yearlySavingPct}%
              </span>
            </button>
          </div>
        </div>

        {/* Yearly saving callout */}
        {billing === 'yearly' && (
          <div className="reveal text-center mb-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/25 rounded-full px-5 py-2">
              <span className="text-green-400 text-sm font-semibold">
                🎉 You save <span className="text-green-300 font-black">${yearlySaving}</span> per year compared to monthly billing
              </span>
            </div>
          </div>
        )}

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`reveal relative rounded-2xl p-6 sm:p-8 flex flex-col ${
                plan.featured
                  ? 'pricing-featured glow-blue'
                  : 'glass-card border border-white/10'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap">
                  <span className="btn-brand text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                    {plan.badge}
                  </span>
                </div>
              )}

              {plan.featured && (
                <div className="absolute top-4 right-4">
                  <div className="bg-orange-500/20 border border-orange-500/30 rounded-full px-3 py-1">
                    <span className="text-orange-400 text-xs font-bold">🔥 Early Adopter</span>
                  </div>
                </div>
              )}

              {plan.savingBadge && (
                <div className="absolute top-4 right-4">
                  <div className="bg-green-500/20 border border-green-500/30 rounded-full px-3 py-1">
                    <span className="text-green-400 text-xs font-bold">💚 {plan.savingBadge}</span>
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-lg font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-slate-500 text-xs mb-4">{plan.tagline}</p>
                <div className="flex items-end gap-1 mb-1">
                  <span className={`text-4xl sm:text-5xl font-black ${plan.featured ? 'gradient-text' : 'text-white'}`}>
                    {plan.price}
                  </span>
                  <span className="text-slate-400 text-sm mb-2">{plan.period}</span>
                </div>
                {plan.subPeriod && (
                  <p className={`text-xs mt-1 ${plan.name === 'Pro' && billing === 'yearly' ? 'text-green-400 font-semibold' : 'text-slate-500'}`}>
                    {plan.subPeriod}
                  </p>
                )}
                {plan.name === 'Free' && <span className="text-slate-400 text-sm">Forever</span>}
                {plan.name === 'Lifetime' && (
                  <div className="mt-2 text-xs text-orange-400 font-medium">
                    ⏳ First 100 slots at $149 — then increases to $299
                  </div>
                )}
              </div>

              <ul className="flex flex-col gap-2.5 mb-8 flex-1">
                {plan.features.map((feat, i) => (
                  <li key={i} className={`flex items-start gap-2.5 text-sm ${i === 0 && feat.includes('Everything') ? 'text-blue-400 font-semibold' : 'text-slate-300'}`}>
                    {i === 0 && feat.includes('Everything') ? (
                      <span className="flex-shrink-0 mt-0.5">→</span>
                    ) : (
                      <svg className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                    )}
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <a
                href={plan.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn-shimmer flex items-center justify-center gap-2 px-6 py-4 rounded-full font-bold text-sm text-white transition-all duration-300 ${
                  plan.featured
                    ? 'btn-brand shadow-2xl pulse-glow'
                    : 'btn-brand opacity-90 hover:opacity-100'
                }`}
              >
                <span className="relative z-10">{plan.cta}</span>
                <svg className="w-4 h-4 relative z-10 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6"/>
                </svg>
              </a>
            </div>
          ))}
        </div>

        {/* Guarantees */}
        <div className="reveal">
          <div className="glass-card border border-white/8 rounded-2xl p-6">
            <p className="text-center text-slate-400 text-sm font-semibold mb-4">All plans include:</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {guarantees.map((g) => (
                <div key={g.text} className="flex items-start gap-2.5 text-sm text-slate-400">
                  <span className="flex-shrink-0 text-base">{g.icon}</span>
                  <span>{g.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
