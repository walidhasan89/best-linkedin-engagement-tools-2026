export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo + brand — clickable to homepage */}
          <a
            href="https://replychief.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 group"
          >
            <img
              src="https://replychief.com/asset/logo.png"
              alt="ReplyChief"
              className="h-7 w-auto transition-opacity duration-200 group-hover:opacity-80"
            />
            <div>
              <div className="text-white font-bold text-sm group-hover:text-blue-300 transition-colors duration-200">ReplyChief</div>
              <div className="text-slate-600 text-xs">
                A product of{' '}
                <a
                  href="https://inoviqa.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-500 hover:text-blue-400 transition-colors duration-200 underline underline-offset-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  Inoviqa
                </a>
              </div>
            </div>
          </a>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
            <a href="https://replychief.com/" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-slate-300 transition-colors">Website</a>
            <a href="https://replychief.com/privacy" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="https://replychief.com/terms" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-slate-300 transition-colors">Terms of Service</a>
            <a href="https://replychief.com/support" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-slate-300 transition-colors">Support</a>
            <a
              href="https://chromewebstore.google.com/detail/replychief-linkedin-ai-co/fmigngdcmjgeojnnocphdnkdlkfeiiig"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 transition-colors font-medium"
            >
              Add to Chrome
            </a>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
          <p>
            © 2026 ReplyChief. A product of{' '}
            <a
              href="https://inoviqa.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-400 transition-colors underline underline-offset-2"
            >
              Inoviqa
            </a>
            . All rights reserved.
          </p>
          <p>Best LinkedIn Engagement Tools 2026 – Expert Comparison</p>
        </div>
      </div>
    </footer>
  );
}
