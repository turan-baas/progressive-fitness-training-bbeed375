"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-[0_1px_20px_rgba(0,0,0,0.06)]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20">
        {/* Logo */}
        <a
          href="#hero"
          className="font-[family-name:var(--font-playfair)] text-xl font-bold tracking-tight"
        >
          <span className={scrolled ? "text-[var(--color-text)]" : "text-white"}>
            Progressive
          </span>
          <span className="text-[var(--color-accent)]"> Fitness</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`link-underline text-[0.8rem] uppercase tracking-[0.15em] font-medium transition-colors duration-300 ${
                scrolled
                  ? "text-[var(--color-text)] hover:text-[var(--color-accent)]"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-[var(--color-accent)] text-[var(--color-text)] text-[0.8rem] uppercase tracking-[0.15em] font-medium px-7 py-2.5 rounded-full hover:scale-[1.03] hover:shadow-xl transition-all duration-300"
          >
            Contact
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden relative z-50 w-8 h-8 flex flex-col justify-center items-center gap-1.5"
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-[2px] transition-all duration-300 ${
              menuOpen
                ? "rotate-45 translate-y-[5px] bg-white"
                : scrolled
                ? "bg-[var(--color-text)]"
                : "bg-white"
            }`}
          />
          <span
            className={`block w-6 h-[2px] transition-all duration-300 ${
              menuOpen
                ? "opacity-0"
                : scrolled
                ? "bg-[var(--color-text)]"
                : "bg-white"
            }`}
          />
          <span
            className={`block w-6 h-[2px] transition-all duration-300 ${
              menuOpen
                ? "-rotate-45 -translate-y-[5px] bg-white"
                : scrolled
                ? "bg-[var(--color-text)]"
                : "bg-white"
            }`}
          />
        </button>
      </nav>

      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 bg-[var(--color-primary)]/95 backdrop-blur-md flex flex-col items-center justify-center gap-8 transition-all duration-500 md:hidden ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {navLinks.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className="text-white text-2xl font-[family-name:var(--font-playfair)] font-semibold tracking-wide transition-all duration-500"
            style={{
              transitionDelay: menuOpen ? `${i * 80}ms` : "0ms",
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? "translateY(0)" : "translateY(20px)",
            }}
          >
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          onClick={() => setMenuOpen(false)}
          className="mt-4 bg-[var(--color-accent)] text-[var(--color-text)] text-sm uppercase tracking-[0.15em] font-medium px-10 py-3.5 rounded-full transition-all duration-500"
          style={{
            transitionDelay: menuOpen ? `${navLinks.length * 80}ms` : "0ms",
            opacity: menuOpen ? 1 : 0,
            transform: menuOpen ? "translateY(0)" : "translateY(20px)",
          }}
        >
          Contact
        </a>
      </div>
    </header>
  );
}
