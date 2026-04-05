"use client";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[var(--color-primary)]"
    >
      {/* Background geometric composition */}
      <div className="absolute inset-0">
        {/* Gradient base */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] via-[#2D2D2D] to-[#1f1f1f]" />

        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Large accent circle */}
        <div
          className="animate-float-slow absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full opacity-[0.07]"
          style={{
            background:
              "radial-gradient(circle, var(--color-accent) 0%, transparent 70%)",
          }}
        />

        {/* Floating geometric shapes */}
        <div className="animate-float absolute top-[15%] left-[8%] w-24 h-24 border border-[var(--color-accent)]/20 rotate-45" />
        <div className="animate-float-slow absolute bottom-[20%] right-[12%] w-40 h-40 border border-white/10 rounded-full" />
        <div className="animate-float absolute top-[60%] left-[15%] w-16 h-16 bg-[var(--color-accent)]/10 rounded-full" />
        <div className="animate-float-slow absolute top-[25%] right-[25%] w-3 h-3 bg-[var(--color-accent)] rounded-full opacity-40" />
        <div className="animate-float absolute bottom-[35%] left-[40%] w-2 h-2 bg-white rounded-full opacity-20" />

        {/* Diagonal accent line */}
        <div className="absolute top-0 right-[30%] w-[1px] h-full bg-gradient-to-b from-transparent via-[var(--color-accent)]/10 to-transparent rotate-[15deg] origin-top" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <p className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.2em] font-medium mb-6">
          Premium Personal Training — NYC
        </p>

        <h1 className="font-[family-name:var(--font-playfair)] text-[2.75rem] md:text-[4rem] lg:text-[5rem] font-bold text-white leading-[0.95] tracking-[-0.03em] mb-8">
          Progressive
          <br />
          <span className="text-[var(--color-accent)]">Fitness</span> Training
        </h1>

        <p className="max-w-xl mx-auto text-[#F5F5F5] text-base md:text-xl font-light leading-relaxed mb-12">
          Where science meets dedication. Elite personal training crafted for
          those who demand results in the heart of Chelsea.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="bg-[var(--color-accent)] text-[var(--color-text)] text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full hover:scale-[1.03] hover:shadow-2xl hover:brightness-110 transition-all duration-300"
          >
            Start Your Journey
          </a>
          <a
            href="#about"
            className="border border-white/20 text-white text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full hover:bg-white/10 transition-all duration-300"
          >
            Learn More
          </a>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[var(--color-bg)] to-transparent" />
    </section>
  );
}
