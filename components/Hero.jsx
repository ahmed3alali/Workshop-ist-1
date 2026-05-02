"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=2000&q=85"
          alt="Luxury Dubai skyline"
          className="w-full h-full object-cover"
        />
        {/* Multi-layer overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(13,13,13,0.7)] via-[rgba(13,13,13,0.45)] to-[rgba(13,13,13,0.85)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[rgba(13,13,13,0.5)] via-transparent to-transparent" />
      </div>

      {/* Decorative vertical line */}
      <div className="absolute left-12 top-0 bottom-0 hidden xl:flex items-center z-10">
        <div className="w-px h-1/2 bg-gradient-to-b from-transparent via-[var(--color-gold)] to-transparent opacity-40" />
      </div>

      {/* Content */}
      <div
        className="relative z-10 mx-auto px-6 lg:px-12 w-full"
        style={{ maxWidth: "var(--container-max)" }}
      >
        <div className="max-w-3xl">
          {/* Eyebrow label */}
          <div className="flex items-center gap-4 mb-8 animate-fade-in">
            <div className="w-8 h-px bg-[var(--color-gold)]" />
            
          </div>

          {/* Headline */}
          <h1
            className="font-display text-6xl md:text-7xl lg:text-8xl font-light text-white leading-[1.05] mb-8"
            style={{ animationDelay: "0.1s" }}
          >
            Where Luxury
            <br />
            <span className="italic text-[var(--color-gold)]">Meets</span>
            <br />
            Extraordinary
          </h1>

          {/* Subheadline */}
          <p
            className="font-body text-base md:text-lg font-light text-[var(--color-silver)] max-w-xl leading-relaxed mb-12 animate-fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            Access an exclusive portfolio of the finest apartments, villas, and
            commercial spaces across Dubai&apos;s most prestigious addresses.
            Curated for those who expect nothing less.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 animate-fade-in" style={{ animationDelay: "0.5s" }}>
            <Link
              href="/#listings"
              id="hero-explore-cta"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[var(--color-gold)] text-[var(--color-obsidian)] font-body text-sm font-medium tracking-[0.1em] uppercase hover:bg-[var(--color-gold-light)] transition-all duration-300 group"
            >
              Explore Properties
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
            <Link
              href="/#contact"
              id="hero-contact-cta"
              className="inline-flex items-center gap-3 px-8 py-4 border border-white/30 text-white font-body text-sm font-light tracking-[0.1em] uppercase hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-all duration-300"
            >
              Speak to an Advisor
            </Link>
          </div>
        </div>

        {/* Stats Row */}
        <div className="mt-24 pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-8 animate-fade-in" style={{ animationDelay: "0.7s" }}>
          {[
            { value: "2,400+", label: "Properties Listed" },
            { value: "1,800+", label: "Satisfied Clients" },
            { value: "15+", label: "Years of Excellence" },
            { value: "$12B+", label: "In Transactions" },
          ].map((stat) => (
            <div key={stat.label} className="text-center md:text-left">
              <div className="font-display text-3xl md:text-4xl font-light text-[var(--color-gold)] mb-1">
                {stat.value}
              </div>
              <div className="font-body text-xs font-light tracking-[0.1em] uppercase text-[var(--color-mist)]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: "1s" }}>
        <span className="font-body text-xs tracking-[0.15em] uppercase text-[var(--color-mist)]">
          Scroll
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-[var(--color-gold)] to-transparent animate-pulse" />
      </div>
    </section>
  );
}
