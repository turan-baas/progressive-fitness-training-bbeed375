export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {/* Left — Brand */}
          <div>
            <p className="font-[family-name:var(--font-playfair)] text-xl font-bold mb-3">
              Progressive <span className="text-[var(--color-accent)]">Fitness</span>
            </p>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Elite personal training in the heart of Chelsea, New York City.
              Your transformation starts here.
            </p>
          </div>

          {/* Center — Nav */}
          <div>
            <p className="text-[0.75rem] uppercase tracking-[0.15em] text-white/40 mb-4 font-medium">
              Navigation
            </p>
            <div className="flex flex-col gap-3">
              {["Home", "About", "Services", "Reviews", "Contact"].map((label) => (
                <a
                  key={label}
                  href={`#${label.toLowerCase() === "home" ? "hero" : label.toLowerCase()}`}
                  className="text-white/60 text-sm hover:text-[var(--color-accent)] transition-colors duration-200"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Right — Contact */}
          <div>
            <p className="text-[0.75rem] uppercase tracking-[0.15em] text-white/40 mb-4 font-medium">
              Contact
            </p>
            <div className="space-y-3">
              <a
                href="tel:+13476741413"
                className="flex items-center gap-3 text-white/60 text-sm hover:text-[var(--color-accent)] transition-colors"
              >
                <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                (347) 674-1413
              </a>
              <div className="flex items-start gap-3 text-white/60 text-sm">
                <svg className="w-4 h-4 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                135 W 20th St, New York, NY 10011
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            &copy; 2026 Progressive Fitness Training. All rights reserved.
          </p>
          <p className="text-white/20 text-xs">
            Chelsea, New York City
          </p>
        </div>
      </div>
    </footer>
  );
}
