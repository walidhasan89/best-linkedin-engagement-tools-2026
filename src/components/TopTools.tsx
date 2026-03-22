import { useEffect, useRef } from 'react';

interface Tool {
  rank: number;
  name: string;
  badge?: string;
  rating: number;
  category: string;
  tagline: string;
  description: string;
  strengths: string[];
  limitations: string[];
  pricing: { label: string; value: string }[];
  safety: string;
  safetyColor: string;
  bestFor: string;
  featured?: boolean;
  cta?: { label: string; href: string };
  seoLinks?: { href: string; text: string; context: string }[];
}

const tools: Tool[] = [
  {
    rank: 1,
    name: 'ReplyChief',
    badge: '⭐ Editor\'s Pick',
    rating: 5,
    category: 'AI Comment Generator',
    tagline: 'Best AI Comment Generator',
    description: 'AI-powered Chrome extension that generates context-aware, human-sounding LinkedIn comments in one click. Reads full post text, images, carousels, and linked content to produce highly relevant replies.',
    strengths: [
      'Deepest context analysis — analyzes images, carousels, linked articles, AND existing comment threads',
      '3-4 unique suggestions per post — more options than any competitor',
      '8 tone profiles + full customization with custom prompt instructions',
      'Under 2-second generation speed — fastest in testing',
      'Anti-AI-slop engine — trained to avoid detectable AI patterns',
      'Tone memory — learns from your edits and adapts over time',
      'Browser-based architecture — no cloud servers, no credential access',
      'Human review on every comment — nothing posts without your approval',
      'Smart pacing — built-in engagement limits and natural timing',
      'Lifetime plan available — $149 one-time for unlimited forever',
    ],
    limitations: [
      'Chrome-only (Chromium-based browsers like Edge, Brave, Arc supported)',
      'No post-creation features — laser-focused on commenting',
      'Image analysis requires Pro or Lifetime plan',
    ],
    pricing: [
      { label: 'Free', value: '$0 forever — 10 comments/day' },
      { label: 'Pro', value: '$5.99/month or $59/year' },
      { label: 'Lifetime', value: '$149 one-time (first 100 slots)' },
    ],
    safety: '✅ Zero account restrictions reported. Ever.',
    safetyColor: 'text-green-400',
    bestFor: 'Any professional who wants the highest-quality AI comments, maximum safety, and best long-term value.',
    featured: true,
    cta: { label: 'Try ReplyChief Free', href: 'https://chromewebstore.google.com/detail/replychief-linkedin-ai-co/fmigngdcmjgeojnnocphdnkdlkfeiiig' },
    seoLinks: [
      { href: 'https://replychief.com/linkedin-commenting-tool-for-sales', text: 'LinkedIn commenting tool for sales professionals', context: 'sales teams' },
      { href: 'https://replychief.com/linkedin-personal-branding-ai-tool', text: 'LinkedIn personal branding AI tool', context: 'personal brand' },
      { href: 'https://replychief.com/linkedin-comment-generator-for-founders', text: 'LinkedIn comment generator for founders', context: 'founders' },
      { href: 'https://replychief.com/ai-writing-assistant-for-linkedin', text: 'AI writing assistant for LinkedIn', context: 'writing' },
    ],
  },
  {
    rank: 2,
    name: 'Engage AI',
    rating: 3,
    category: 'AI Comment Generator',
    tagline: 'AI Comment Generator',
    description: 'Chrome extension that generates AI comments on LinkedIn posts. One of the earliest entrants in the AI comment space with a sizable user base.',
    strengths: [
      'Established brand with a large user community',
      'Integrates with LinkedIn feed via Chrome extension',
      'Offers basic tone selection (3 options)',
      'Relatively simple interface — easy to learn',
      'CRM integration for tracking engagement with prospects',
    ],
    limitations: [
      'Text-only analysis — cannot read images, carousels, or infographics',
      'Single comment per generation — no multi-option selection',
      'Limited tone customization — only 3 pre-set tones, no custom instructions',
      'Slower generation — 3-5 seconds per comment vs ReplyChief\'s sub-2-second',
      'Detectable AI patterns — comments occasionally use recognizable AI phrases',
      'No smart pacing — users must self-regulate engagement speed',
      'Higher price point — no lifetime option available',
    ],
    pricing: [
      { label: 'Free', value: 'Limited trial (5 comments/day, 7 days)' },
      { label: 'Paid', value: 'Starting at $29/month' },
    ],
    safety: '⚠️ Generally safe, though some comment quality triggers suspicion.',
    safetyColor: 'text-yellow-400',
    bestFor: 'Users who want a familiar brand and don\'t need advanced customization.',
  },
  {
    rank: 3,
    name: 'PowerIn',
    rating: 3,
    category: 'Pods + AI Comments',
    tagline: 'LinkedIn Engagement Platform',
    description: 'LinkedIn engagement platform focused on commenting pods and AI-assisted engagement. Combines community-based engagement with AI tools.',
    strengths: [
      'Engagement pod functionality for mutual comment support',
      'AI comment generation with basic context awareness',
      'Community features that foster networking among users',
      'Built-in analytics for tracking engagement impact',
      'Active user community with regular updates',
    ],
    limitations: [
      'Pod-based engagement is controversial — LinkedIn has flagged pods as artificial engagement manipulation',
      'AI comment quality is moderate — text-only, limited depth',
      'Comments from pod members can appear coordinated to LinkedIn\'s algorithm',
      'Requires ongoing community participation — adds to your engagement obligations',
      'Limited tone customization compared to ReplyChief',
      'No image or carousel analysis',
    ],
    pricing: [
      { label: 'Free', value: 'Limited pod access' },
      { label: 'Premium', value: 'Starting at $19/month' },
    ],
    safety: '⚠️ Mixed. Pod model carries inherent risk that pure AI tools don\'t face.',
    safetyColor: 'text-yellow-400',
    bestFor: 'Users who want a community-driven approach and are comfortable with pod dynamics.',
  },
  {
    rank: 4,
    name: 'Taplio',
    rating: 3,
    category: 'All-in-One Platform',
    tagline: 'Comprehensive LinkedIn Growth Platform',
    description: 'Comprehensive LinkedIn growth platform that covers content creation, scheduling, and engagement. A broad toolkit rather than a commenting specialist.',
    strengths: [
      'All-in-one LinkedIn management platform',
      'Post creation and scheduling capabilities',
      'Content inspiration library with viral post examples',
      'Analytics dashboard for tracking overall LinkedIn performance',
      'Lead list building features for sales teams',
      'Integration with other marketing tools',
    ],
    limitations: [
      'Commenting is not the primary focus — quality doesn\'t match dedicated tools',
      'Not a Chrome extension — standalone web platform adds workflow friction',
      'No real-time feed integration — can\'t analyze posts as you scroll',
      'Expensive for commenting alone — starting at $49/month',
      'Limited comment customization — no custom prompt instructions or voice memory',
      'No image/carousel analysis for comment generation',
    ],
    pricing: [
      { label: 'Starter', value: '$49/month' },
      { label: 'Standard', value: '$79/month' },
    ],
    safety: '✅ Good. Doesn\'t automate posting; operates through standard browser interactions.',
    safetyColor: 'text-green-400',
    bestFor: 'Users who want an all-in-one LinkedIn platform and don\'t need best-in-class commenting.',
  },
  {
    rank: 5,
    name: 'CommenTron',
    rating: 2,
    category: 'Auto-Commenter',
    tagline: 'Automated LinkedIn Commenting Tool',
    description: 'Automated LinkedIn commenting tool that posts comments without human review. Operates on a cloud-based architecture — set it and forget it.',
    strengths: [
      'Fully automated workflow — no manual review required',
      'Can run in the background 24/7',
      'Bulk commenting capabilities',
      'Keyword-based targeting to find relevant posts',
      'Scheduling features for timed engagement',
    ],
    limitations: [
      '⚠️ Cloud-based architecture — the single biggest red flag. Activity from data center IPs is flagged by LinkedIn',
      'No human review — errors, irrelevant comments, and tone-deaf responses go live automatically',
      'Template-based comments — primarily uses template libraries with basic variable substitution',
      'No contextual analysis — matches keywords and selects templates, frequently missing the post\'s point',
      'LinkedIn actively detects this type of tool — bans commonly reported',
      'No tone customization — one default commenting style',
      'No image analysis — visual content completely ignored',
    ],
    pricing: [
      { label: 'Starting at', value: '$15/month' },
    ],
    safety: '❌ Poor. Multiple users report account restrictions, temporary bans, and permanent suspensions.',
    safetyColor: 'text-red-400',
    bestFor: 'Honestly? Nobody. The risks far outweigh any time savings. We strongly advise against it.',
  },
  {
    rank: 6,
    name: 'AuthoredUp',
    rating: 3,
    category: 'Post Creation',
    tagline: 'LinkedIn Post Creation & Formatting',
    description: 'LinkedIn post creation and formatting tool with analytics. Primarily focused on content creation, not commenting. Excellent at what it does — but a different category.',
    strengths: [
      'Outstanding post formatting and preview features',
      'Rich text editor with LinkedIn-specific formatting',
      'Post template library and content hooks',
      'Performance analytics for tracking post metrics',
      'Draft management and scheduling capabilities',
      'Chrome extension integrating with LinkedIn\'s composer',
    ],
    limitations: [
      'No commenting features at all — doesn\'t generate, assist with, or manage LinkedIn comments',
      'Solves a different problem — content creation, not engagement',
      'Doesn\'t drive engagement — helps you create better posts but not engage with others\' content',
    ],
    pricing: [
      { label: 'Free', value: 'Basic formatting tier' },
      { label: 'Premium', value: '$19.95/month' },
    ],
    safety: '✅ Excellent. Purely a content creation tool with no automation risk.',
    safetyColor: 'text-green-400',
    bestFor: 'LinkedIn creators who want better post formatting and analytics. Pairs well with ReplyChief.',
  },
  {
    rank: 7,
    name: 'Lemlist',
    rating: 3,
    category: 'Outreach Platform',
    tagline: 'Multi-Channel Outreach Platform',
    description: 'Multi-channel outreach platform with LinkedIn automation features. Primarily a sales outreach tool that includes LinkedIn engagement as one channel.',
    strengths: [
      'Multi-channel outreach sequences (email + LinkedIn + calls)',
      'LinkedIn profile visit and connection request automation',
      'Basic commenting capabilities within outreach sequences',
      'CRM integrations and analytics',
      'Team collaboration features',
    ],
    limitations: [
      'Commenting is a secondary feature within a larger outreach platform',
      'Comment quality is basic — not AI-contextual',
      'Cloud-based LinkedIn automation carries account risk',
      'Expensive for users who only need commenting ($59+/month)',
      'Not designed for organic personal branding — built for sales outreach',
    ],
    pricing: [
      { label: 'Starting at', value: '$59/month' },
    ],
    safety: '⚠️ Moderate risk. Cloud-based LinkedIn automation features can trigger detection.',
    safetyColor: 'text-yellow-400',
    bestFor: 'Sales teams running multi-channel outreach who need LinkedIn as one touchpoint.',
  },
  {
    rank: 8,
    name: 'Dux-Soup',
    rating: 2.5,
    category: 'LinkedIn Automation',
    tagline: 'Legacy LinkedIn Automation Tool',
    description: 'LinkedIn automation tool for profile visits, connection requests, and basic engagement. One of the older LinkedIn automation tools on the market.',
    strengths: [
      'Automated profile visits for visibility',
      'Connection request automation with personalization',
      'Basic engagement automation (likes, endorsements)',
      'CRM integrations',
      'Browser-based operation',
    ],
    limitations: [
      'Minimal commenting capability — uses templates rather than AI generation',
      'Focused on outbound automation rather than engagement quality',
      'No AI comment generation',
      'No context analysis',
      'Generic, detectable comment patterns',
      'Interface feels dated compared to modern tools',
    ],
    pricing: [
      { label: 'Starting at', value: '$14.99/month' },
    ],
    safety: '⚠️ Moderate. Browser-based operation is safer than cloud, but automated patterns can trigger detection.',
    safetyColor: 'text-yellow-400',
    bestFor: 'Legacy users who need basic LinkedIn profile automation — not AI commenting.',
  },
  {
    rank: 9,
    name: 'Waalaxy',
    rating: 2.5,
    category: 'Prospecting Platform',
    tagline: 'LinkedIn Prospecting & Outreach',
    description: 'LinkedIn prospecting and outreach automation platform. Combines LinkedIn and email outreach in automated sequences.',
    strengths: [
      'LinkedIn + email multi-channel sequences',
      'Automated connection requests and messages',
      'Visual sequence builder',
      'Cloud-based dashboard with team features',
    ],
    limitations: [
      'Commenting is a minor feature within a prospecting platform',
      'No AI comment generation — uses templates and basic personalization',
      'Cloud-based LinkedIn interactions carry account risk',
      'Comments are not contextually generated',
      'Expensive for commenting alone ($56+/month)',
      'Better suited for outbound prospecting than engagement',
    ],
    pricing: [
      { label: 'Starting at', value: '$56/month' },
    ],
    safety: '⚠️ Moderate risk. Cloud-based LinkedIn actions face same detection concerns as other cloud tools.',
    safetyColor: 'text-yellow-400',
    bestFor: 'Sales teams wanting LinkedIn + email prospecting sequences.',
  },
  {
    rank: 10,
    name: 'Shield Analytics',
    rating: 3,
    category: 'Analytics',
    tagline: 'LinkedIn Analytics & Reporting',
    description: 'LinkedIn analytics and reporting platform. Tracks post performance, audience growth, and engagement metrics.',
    strengths: [
      'Detailed LinkedIn analytics beyond what LinkedIn natively provides',
      'Post performance tracking and comparison',
      'Audience demographics and growth trends',
      'Content performance insights',
      'Export capabilities for reporting',
      'Multi-profile analytics for teams',
    ],
    limitations: [
      'No engagement or commenting features — purely an analytics tool',
      'Doesn\'t generate comments or assist with engagement',
      'Provides insights about what\'s working but doesn\'t help you act on them',
      'Analytics-only tools have limited impact without execution tools',
    ],
    pricing: [
      { label: 'Starting at', value: '$25/month' },
    ],
    safety: '✅ Excellent. Analytics-only tool with no automation risk.',
    safetyColor: 'text-green-400',
    bestFor: 'LinkedIn professionals who want deeper analytics. Pairs well with ReplyChief.',
  },
];

function Stars({ count, max = 5 }: { count: number; max?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: max }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < Math.floor(count) ? 'text-yellow-400' : i < count ? 'text-yellow-400 opacity-50' : 'text-slate-700'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="ml-1 text-sm font-semibold text-slate-400">{count}/5</span>
    </div>
  );
}

function ToolCard({ tool }: { tool: Tool }) {
  return (
    <div className={`reveal rounded-2xl p-6 sm:p-8 mb-8 relative overflow-hidden ${tool.featured ? 'pricing-featured' : 'glass-card'}`}>
      {tool.featured && (
        <div className="absolute top-0 right-0 btn-brand text-white text-xs font-bold px-4 py-1.5 rounded-bl-2xl rounded-tr-2xl">
          ⭐ Editor's Pick
        </div>
      )}

      <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl font-black text-slate-600">#{tool.rank}</span>
            <h3 className="text-xl sm:text-2xl font-black text-white">{tool.name}</h3>
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-slate-400">
              {tool.category}
            </span>
          </div>
          <p className="text-slate-400 text-sm">{tool.tagline}</p>
        </div>
        <Stars count={tool.rating} />
      </div>

      <p className="text-slate-300 text-sm leading-relaxed mb-6">{tool.description}</p>

      <div className="grid sm:grid-cols-2 gap-6 mb-6">
        <div>
          <h4 className="text-green-400 font-semibold text-sm mb-3 flex items-center gap-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
            Key Strengths
          </h4>
          <ul className="flex flex-col gap-2">
            {tool.strengths.map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                <span className="text-green-500 flex-shrink-0 mt-0.5">✓</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-red-400 font-semibold text-sm mb-3 flex items-center gap-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"/></svg>
            Key Limitations
          </h4>
          <ul className="flex flex-col gap-2">
            {tool.limitations.map((l, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
                <span className="text-red-500 flex-shrink-0 mt-0.5">✗</span>
                <span>{l}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 mb-4">
        <div className="flex-1 min-w-[200px]">
          <h4 className="text-slate-400 font-semibold text-xs uppercase tracking-wider mb-2">Pricing</h4>
          <div className="flex flex-wrap gap-2">
            {tool.pricing.map((p, i) => (
              <span key={i} className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-slate-300">
                <span className="text-white font-semibold">{p.label}:</span> {p.value}
              </span>
            ))}
          </div>
        </div>
        <div className="flex-1 min-w-[200px]">
          <h4 className="text-slate-400 font-semibold text-xs uppercase tracking-wider mb-2">Safety Record</h4>
          <p className={`text-sm font-medium ${tool.safetyColor}`}>{tool.safety}</p>
        </div>
      </div>

      <div className="bg-blue-500/5 border border-blue-500/15 rounded-xl p-4 mb-5">
        <p className="text-slate-400 text-xs uppercase tracking-wider font-semibold mb-1">Best For</p>
        <p className="text-slate-300 text-sm">{tool.bestFor}</p>
      </div>

      {tool.seoLinks && tool.seoLinks.length > 0 && (
        <div className="mb-5 bg-white/3 border border-white/8 rounded-xl p-4">
          <p className="text-slate-500 text-xs uppercase tracking-wider font-semibold mb-3">Also Used As</p>
          <div className="flex flex-wrap gap-2">
            {tool.seoLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 bg-blue-500/10 hover:bg-blue-500/15 border border-blue-500/20 rounded-full px-3 py-1.5 transition-all duration-200"
              >
                <svg className="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
                {link.text}
              </a>
            ))}
          </div>
        </div>
      )}

      {tool.cta && (
        <a
          href={tool.cta.href}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-brand btn-shimmer inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-bold text-sm shadow-lg"
        >
          <span className="relative z-10">{tool.cta.label}</span>
          <svg className="w-4 h-4 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
        </a>
      )}
    </div>
  );
}

export default function TopTools() {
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
    <section id="top-tools" ref={sectionRef} className="relative py-24">
      <div className="orb w-[400px] h-[400px] top-[200px] right-[-100px] opacity-10" style={{ background: 'radial-gradient(circle, #3b82f6, transparent 70%)' }} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="reveal text-center mb-16">
          <div className="badge-new inline-flex mb-4">30+ Days Tested</div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Top 10 LinkedIn Engagement<br />
            <span className="gradient-text">Tools Compared</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-6">
            We've evaluated the 10 most popular LinkedIn engagement tools available in 2026. Each tool was tested on real LinkedIn accounts for a minimum of 30 days.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {['AI Comment Quality', 'Safety', 'Speed', 'Customization', 'Ease of Use', 'Pricing & Value'].map((item) => (
              <span key={item} className="bg-white/5 border border-white/10 rounded-full px-4 py-1.5 text-xs font-semibold text-slate-400">
                {item}
              </span>
            ))}
          </div>
        </div>

        {tools.map((tool) => (
          <ToolCard key={tool.name} tool={tool} />
        ))}
      </div>
    </section>
  );
}
