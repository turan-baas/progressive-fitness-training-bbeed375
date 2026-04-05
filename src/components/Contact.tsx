"use client";

import { useScrollReveal } from "./useScrollReveal";

export default function Contact() {
  useScrollReveal();

  return (
    <section id="contact" className="py-28 lg:py-36 bg-[var(--color-surface)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20 reveal">
          <p className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.15em] font-medium mb-4">
            Get in Touch
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-[2rem] md:text-[2.75rem] font-semibold tracking-[-0.02em] text-[var(--color-text)]">
            Start Your Transformation
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
          {/* Left — Contact info & form */}
          <div className="reveal">
            <div className="space-y-6 mb-12">
              {/* Phone */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text-muted)] uppercase tracking-wider">Phone</p>
                  <a
                    href="tel:+13476741413"
                    className="text-[var(--color-text)] font-medium hover:text-[var(--color-accent)] transition-colors"
                  >
                    (347) 674-1413
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text-muted)] uppercase tracking-wider">Address</p>
                  <p className="text-[var(--color-text)] font-medium">
                    135 W 20th St, New York, NY 10011
                  </p>
                </div>
              </div>

              {/* Google Maps button */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=135+W+20th+St+New+York+NY+10011"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[var(--color-accent)] text-[var(--color-accent)] text-sm uppercase tracking-[0.1em] font-medium px-6 py-3 rounded-full hover:bg-[var(--color-accent)] hover:text-[var(--color-text)] transition-all duration-300"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
                Open in Google Maps
              </a>
            </div>

            {/* Contact form */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="space-y-5"
            >
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full bg-white border border-neutral-200 rounded-xl px-5 py-4 text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/40 focus:border-[var(--color-accent)] transition-all"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full bg-white border border-neutral-200 rounded-xl px-5 py-4 text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/40 focus:border-[var(--color-accent)] transition-all"
                />
              </div>
              <div>
                <textarea
                  placeholder="Your Message"
                  rows={4}
                  className="w-full bg-white border border-neutral-200 rounded-xl px-5 py-4 text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/40 focus:border-[var(--color-accent)] transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[var(--color-accent)] text-[var(--color-text)] text-sm uppercase tracking-[0.15em] font-medium py-4 rounded-full hover:scale-[1.02] hover:shadow-xl transition-all duration-300"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Right — Map placeholder */}
          <div className="reveal reveal-delay-1">
            <div className="relative w-full h-full min-h-[400px] bg-[var(--color-primary)] rounded-2xl overflow-hidden border-2 border-[var(--color-accent)]/20">
              {/* Map grid pattern */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
                  backgroundSize: "30px 30px",
                }}
              />

              {/* Decorative map pin */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div className="w-16 h-16 bg-[var(--color-accent)] rounded-full flex items-center justify-center shadow-2xl">
                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  </div>
                  {/* Pulse ring */}
                  <div className="absolute inset-0 w-16 h-16 bg-[var(--color-accent)] rounded-full animate-ping opacity-20" />
                </div>
              </div>

              {/* Radial streets effect */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white" />
                <div className="absolute top-0 left-1/2 w-[1px] h-full bg-white" />
                <div className="absolute top-1/2 left-1/2 w-full h-[1px] bg-white rotate-45 origin-center" />
                <div className="absolute top-1/2 left-1/2 w-full h-[1px] bg-white -rotate-45 origin-center" />
              </div>

              {/* Bottom overlay */}
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/60 to-transparent p-6">
                <p className="text-white font-[family-name:var(--font-playfair)] font-semibold text-lg">
                  Progressive Fitness Training
                </p>
                <p className="text-white/60 text-sm">
                  135 W 20th St, New York, NY 10011
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
