import { whyChooseUs, stats } from "@/data/properties";

export default function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      className="py-24 bg-[var(--color-obsidian)] relative overflow-hidden"
    >
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, var(--color-gold) 0%, transparent 50%), radial-gradient(circle at 75% 75%, var(--color-gold) 0%, transparent 50%)`,
          }}
        />
      </div>

      <div
        className="relative mx-auto px-6 lg:px-12"
        style={{ maxWidth: "var(--container-max)" }}
      >
        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Left — heading and stats */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-5 h-px bg-[var(--color-gold)]" />
              <span className="font-body text-xs tracking-[0.18em] uppercase text-[var(--color-gold)] font-medium">
                Why EstateElite
              </span>
            </div>
            <h2 className="font-display text-5xl md:text-6xl font-light text-white leading-tight mb-8">
              A Different
              <br />
              <span className="italic text-[var(--color-gold)]">Standard</span>
              <br />
              of Service
            </h2>
            <p className="font-body text-sm font-light text-[var(--color-silver)] leading-relaxed mb-14 max-w-md">
              For fifteen years, we have been the trusted advisors to Dubai&apos;s most discerning buyers, sellers, and investors. Our reputation is built on results, built on relationships, and built on integrity.
            </p>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="border-l-2 border-[var(--color-gold)] pl-5">
                  <div className="font-display text-4xl font-light text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="font-body text-xs font-light tracking-[0.1em] uppercase text-[var(--color-mist)]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — feature grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[var(--color-graphite)]">
            {whyChooseUs.map((item, i) => (
              <div
                key={item.id}
                className="bg-[var(--color-charcoal)] p-7 hover:bg-[var(--color-graphite)] transition-colors duration-300 group"
              >
                <div className="text-2xl text-[var(--color-gold)] mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">
                  {item.icon}
                </div>
                <h3 className="font-display text-xl font-light text-white mb-3">
                  {item.title}
                </h3>
                <p className="font-body text-xs font-light text-[var(--color-mist)] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
