import { useState, useEffect } from 'react';

const navLinks = [
  { label: 'Top 10 Tools', href: '#top-tools' },
  { label: 'Comparison', href: '#comparison' },
  { label: 'How to Choose', href: '#how-to-choose' },
  { label: 'Why ReplyChief', href: '#why-replychief' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={scrolled ? undefined : { background: 'transparent' }}
    >
      <div className={`transition-all duration-500 ${scrolled ? 'navbar-glass' : ''}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a href="https://replychief.com/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 flex-shrink-0">
              <img src="https://replychief.com/asset/logo.png" alt="ReplyChief" className="h-8 w-auto" />
              <span className="font-bold text-white text-lg tracking-tight hidden sm:block">ReplyChief</span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-6 overflow-x-auto max-w-[600px] scrollbar-hide">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="nav-link whitespace-nowrap cursor-pointer bg-transparent border-0 outline-none"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* CTA + Hamburger */}
            <div className="flex items-center gap-3">
              <a
                href="https://chromewebstore.google.com/detail/replychief-linkedin-ai-co/fmigngdcmjgeojnnocphdnkdlkfeiiig"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand btn-shimmer hidden sm:flex items-center gap-2 px-4 py-2 rounded-full text-white text-sm font-semibold shadow-lg"
              >
                <svg className="w-4 h-4 relative z-10" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm-1 14l-4-4 1.414-1.414L11 13.172l5.586-5.586L18 9l-7 7z"/>
                </svg>
                <span className="relative z-10">Add to Chrome — It's Free</span>
              </a>

              {/* Hamburger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden flex flex-col gap-1.5 p-2 rounded-lg hover:bg-white/10 transition-colors"
                aria-label="Toggle menu"
              >
                <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
                <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
                <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden mobile-menu navbar-glass">
            <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-white/5 transition-all duration-200 text-sm font-medium"
                >
                  {link.label}
                </button>
              ))}
              <a
                href="https://chromewebstore.google.com/detail/replychief-linkedin-ai-co/fmigngdcmjgeojnnocphdnkdlkfeiiig"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand btn-shimmer mt-2 flex items-center justify-center gap-2 px-4 py-3 rounded-full text-white text-sm font-semibold"
              >
                <span className="relative z-10">Add to Chrome — It's Free</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
