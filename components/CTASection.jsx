import Link from "next/link";

export default function CTASection() {
  return (
    <section
      id="cta"
      className="relative py-0 overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=2000&q=80"
          alt="Luxury property"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[rgba(13,13,13,0.78)]" />
      </div>

      <div
        className="relative z-10 mx-auto px-6 lg:px-12 py-28 md:py-36"
        style={{ maxWidth: "var(--container-max)" }}
      >
        <div className="max-w-2xl mx-auto text-center">
          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-5 h-px bg-[var(--color-gold)]" />
            <span className="font-body text-xs tracking-[0.2em] uppercase text-[var(--color-gold)] font-medium">
              Begin Your Search
            </span>
            <div className="w-5 h-px bg-[var(--color-gold)]" />
          </div>

          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight mb-6">
            Your Perfect
            <br />
            <span className="italic text-[var(--color-gold)]">Property</span>
            <br />
            Awaits
          </h2>

          <p className="font-body text-base font-light text-[var(--color-silver)] leading-relaxed mb-12 max-w-md mx-auto">
            Speak with a dedicated senior advisor today. No obligation, no pressure — just expert guidance tailored to your exact requirements.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/#contact"
              id="cta-primary-btn"
              className="inline-flex items-center gap-3 px-10 py-4 bg-[var(--color-gold)] text-[var(--color-obsidian)] font-body text-sm font-medium tracking-[0.1em] uppercase hover:bg-[var(--color-gold-light)] transition-all duration-300 group"
            >
              Schedule a Consultation
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
            <Link
              href="/#listings"
              id="cta-secondary-btn"
              className="inline-flex items-center gap-3 px-10 py-4 border border-white/30 text-white font-body text-sm font-light tracking-[0.1em] uppercase hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-all duration-300"
            >
              Browse Listings
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="mt-16 pt-8 border-t border-white/10 flex flex-wrap justify-center gap-10">
            {[
              "No Hidden Fees",
              "Licensed & Regulated",
              "15 Years of Trust",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <svg className="w-4 h-4 text-[var(--color-gold)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="font-body text-xs font-light text-[var(--color-silver)] tracking-[0.08em] uppercase">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
