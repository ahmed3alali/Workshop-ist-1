import { propertyTypes } from "@/data/properties";
import Link from "next/link";

export default function PropertyTypesSection() {
  return (
    <section
      id="property-types"
      className="py-24 bg-[var(--color-surface)]"
    >
      <div
        className="mx-auto px-6 lg:px-12"
        style={{ maxWidth: "var(--container-max)" }}
      >
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-5 h-px bg-[var(--color-gold)]" />
            <span className="font-body text-xs tracking-[0.18em] uppercase text-[var(--color-gold)] font-medium">
              Browse by Category
            </span>
            <div className="w-5 h-px bg-[var(--color-gold)]" />
          </div>
          <h2 className="font-display text-5xl md:text-6xl font-light text-[var(--color-charcoal)]">
            Property <span className="italic text-[var(--color-gold-muted)]">Types</span>
          </h2>
        </div>

        {/* Type Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {propertyTypes.map((type) => (
            <Link
              key={type.id}
              href={`/#listings`}
              id={`type-card-${type.id}`}
              className="group relative overflow-hidden h-[480px] block"
            >
              {/* Background Image */}
              <img
                src={type.image}
                alt={type.label}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(13,13,13,0.85)] via-[rgba(13,13,13,0.3)] to-transparent" />

              {/* Count badge */}
              <div className="absolute top-6 right-6 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center bg-white/10 backdrop-blur-sm">
                <span className="font-display text-lg text-white font-light">
                  {type.count}
                </span>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="mb-2">
                  <div className="w-8 h-px bg-[var(--color-gold)] mb-4 transition-all duration-300 group-hover:w-16" />
                  <h3 className="font-display text-3xl font-light text-white mb-2">
                    {type.label}
                  </h3>
                  <p className="font-body text-sm font-light text-[var(--color-silver)] leading-relaxed">
                    {type.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 text-[var(--color-gold)] opacity-0 group-hover:opacity-100 transition-all duration-400 translate-y-2 group-hover:translate-y-0">
                  <span className="font-body text-xs tracking-[0.12em] uppercase font-medium">
                    Explore {type.label}
                  </span>
                  <span>→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
