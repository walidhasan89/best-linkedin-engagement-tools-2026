import { useState, useEffect, useRef } from 'react';

const faqs = [
  {
    q: 'How did you test these tools?',
    a: 'Each tool was installed and used on real LinkedIn accounts for a minimum of 30 days. We evaluated comment quality through blind testing (showing comments to LinkedIn users without identifying the source), measured generation speed with timing tools, assessed safety through architecture analysis and user reports, and compared pricing against feature sets.',
  },
  {
    q: 'Is this comparison biased since ReplyChief is your product?',
    a: 'We\'re transparent: yes, we built ReplyChief. But we\'ve presented honest assessments of every tool, including acknowledging ReplyChief\'s limitations (Chrome-only, no post creation). We encourage you to test any tool on this list — including our competitors — and compare the experience yourself. We\'re confident ReplyChief wins on merit.',
  },
  {
    q: 'Can I use ReplyChief with other tools on this list?',
    a: 'Absolutely. ReplyChief focuses exclusively on commenting, making it complementary to post-creation tools (AuthoredUp), analytics tools (Shield), and scheduling platforms (Taplio). Many professionals use ReplyChief alongside one or more other tools for a complete LinkedIn growth stack.',
  },
  {
    q: 'What if I\'m currently using another tool on this list?',
    a: 'You can install ReplyChief\'s free plan alongside your current tool and compare them side by side. Most users who do this switch to ReplyChief within a week. No commitment, no risk.',
  },
  {
    q: 'Will these rankings change over time?',
    a: 'We update this comparison regularly as tools release new features, change pricing, and evolve their capabilities. Bookmark this page and check back for the latest assessments.',
  },
  {
    q: 'Is ReplyChief safe for my LinkedIn account?',
    a: 'Yes — ReplyChief has never had a single account restriction reported. It\'s a Chrome extension that runs entirely inside your browser session, meaning all activity appears as normal human browsing to LinkedIn. It also requires your explicit approval before posting any comment, and includes smart pacing to keep your activity within natural patterns.',
  },
  {
    q: 'What browsers does ReplyChief support?',
    a: 'ReplyChief works with Google Chrome and all Chromium-based browsers including Microsoft Edge, Brave, Arc, and Opera. Firefox and Safari are not currently supported.',
  },
  {
    q: 'What is the Lifetime plan and why is it limited?',
    a: 'The Lifetime plan is a one-time payment of $149 that gives you unlimited comments forever, all future updates, 5 device slots, and VIP access. It\'s limited to the first 100 early adopter slots — after that, the price permanently increases to $299. This early pricing rewards users who believe in the product from the start.',
  },
];

function FAQItem({ faq, index }: { faq: typeof faqs[0]; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`reveal border border-white/8 rounded-2xl overflow-hidden transition-all duration-300 ${open ? 'bg-white/5 border-blue-500/20' : 'bg-white/2 hover:bg-white/4'}`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
        style={{ transitionDelay: `${index * 60}ms` }}
      >
        <span className={`font-semibold text-sm sm:text-base transition-colors duration-200 ${open ? 'text-blue-300' : 'text-white'}`}>
          {faq.q}
        </span>
        <span className={`flex-shrink-0 w-7 h-7 rounded-full border border-white/10 flex items-center justify-center transition-all duration-300 ${open ? 'bg-blue-500/30 border-blue-500/40 rotate-45' : 'bg-white/5'}`}>
          <svg className="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v12M6 12h12" />
          </svg>
        </span>
      </button>
      {open && (
        <div className="px-6 pb-5">
          <p className="text-slate-400 text-sm leading-relaxed">{faq.a}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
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
    <section id="faq" ref={sectionRef} className="relative py-24 section-alt">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="reveal text-center mb-14">
          <div className="badge-new inline-flex mb-4">Common Questions</div>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            Frequently Asked<br />
            <span className="gradient-text">Questions</span>
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
