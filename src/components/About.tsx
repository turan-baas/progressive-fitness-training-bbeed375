"use client";

import { useScrollReveal } from "./useScrollReveal";

export default function About() {
  useScrollReveal();

  return (
    <section id="about" className="py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-20 items-center">
          {/* Text — 60% */}
          <div className="lg:col-span-3 reveal">
            <p className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.15em] font-medium mb-4">
              About Us
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-[2rem] md:text-[2.75rem] font-semibold tracking-[-0.02em] text-[var(--color-text)] mb-8 leading-tight">
              Built on Passion,
              <br />
              Driven by Results
            </h2>

            <div className="space-y-6 text-[1.125rem] leading-[1.8] text-neutral-600">
              <p>
                Nestled in the vibrant Chelsea neighborhood on West 20th Street,
                Progressive Fitness Training was founded on a simple belief: every
                body has untapped potential waiting to be unlocked. Our trainers
                bring over a decade of combined experience to every session,
                blending cutting-edge exercise science with hands-on coaching that
                actually sticks.
              </p>
              <p>
                We are not your average gym. There are no crowded floors, no
                cookie-cutter programs. Here, every rep has a purpose. Whether you
                are a busy professional looking to reclaim your energy, an athlete
                chasing a personal record, or someone taking the very first step
                toward a healthier life — we meet you exactly where you are.
              </p>
              <p>
                New York City moves fast, and so do we. Our progressive approach
                means your program evolves as you do, keeping your body challenged
                and your mind engaged. This is personal training the way it should
                be — personal.
              </p>
            </div>
          </div>

          {/* Decorative element — 40% */}
          <div className="lg:col-span-2 reveal reveal-delay-1">
            <div className="relative flex items-center justify-center">
              {/* Abstract shapes */}
              <div className="relative w-72 h-80 mx-auto">
                {/* Background shape */}
                <div className="absolute inset-0 bg-[var(--color-surface)] rounded-3xl rotate-3" />
                <div className="absolute inset-4 border-2 border-[var(--color-accent)]/20 rounded-2xl -rotate-2" />

                {/* Years of experience display */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-[family-name:var(--font-playfair)] text-[5rem] font-bold text-[var(--color-text)] leading-none">
                    10+
                  </span>
                  <p className="text-[var(--color-accent)] text-sm uppercase tracking-wider mt-3">
                    Years of Experience
                  </p>
                  <p className="text-[var(--color-text-muted)] text-xs mt-1 tracking-wide">
                    Transforming Lives Since 2015
                  </p>
                </div>

                {/* Floating accent dots */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-[var(--color-accent)] rounded-full opacity-20" />
                <div className="absolute -bottom-3 -left-3 w-6 h-6 bg-[var(--color-accent)] rounded-full opacity-30" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
