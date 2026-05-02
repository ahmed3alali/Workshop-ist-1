import { properties } from "@/data/properties";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { notFound } from "next/navigation";

function formatPrice(price, status) {
  if (status === "For Rent") {
    return `AED ${price.toLocaleString()}/mo`;
  }
  return `AED ${price.toLocaleString()}`;
}

export default async function PropertyDetail({ params }) {
  const resolvedParams = await params;
  const property = properties.find((p) => p.id === resolvedParams.id);

  if (!property) {
    notFound();
  }

  const { title, type, price, location, rooms, bathrooms, size, images, description, features, status } = property;

  return (
    <main className="min-h-screen bg-[var(--color-surface)]">
      <Navbar />

      {/* Hero Gallery */}
      <section className="pt-20">
        <div className="h-[60vh] md:h-[75vh] flex">
          {/* Main Image */}
          <div className="w-full md:w-2/3 h-full pr-1">
            <img src={images[0]} alt={title} className="w-full h-full object-cover" />
          </div>
          {/* Side Images */}
          <div className="hidden md:flex w-1/3 flex-col gap-1">
            <img src={images[1]} alt={title} className="w-full h-1/2 object-cover" />
            <img src={images[2]} alt={title} className="w-full h-1/2 object-cover" />
          </div>
        </div>
        <div className="flex justify-end -mt-16 mr-6 lg:mr-12 relative z-10">
          <button className="px-6 py-3 bg-white text-[var(--color-charcoal)] font-body text-xs tracking-[0.1em] uppercase shadow-lg hover:bg-[var(--color-gold)] hover:text-white transition-colors duration-300">
            View All Images
          </button>
        </div>
      </section>

      <div
        className="mx-auto px-6 lg:px-12 py-16"
        style={{ maxWidth: "var(--container-max)" }}
      >
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Main Content */}
          <div className="lg:w-2/3">
            {/* Header */}
            <div className="mb-10 pb-10 border-b border-[var(--color-pearl)]">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-[var(--color-obsidian)] text-[var(--color-gold)] text-[10px] font-body tracking-[0.12em] uppercase">
                  {status}
                </span>
                <span className="px-3 py-1 bg-[var(--color-pearl)] text-[var(--color-charcoal)] text-[10px] font-body tracking-[0.1em] uppercase">
                  {type}
                </span>
              </div>
              <h1 className="font-display text-4xl md:text-5xl font-light text-[var(--color-charcoal)] leading-tight mb-4">
                {title}
              </h1>
              <div className="flex items-center gap-2 text-[var(--color-mist)]">
                <svg className="w-4 h-4 text-[var(--color-gold)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                <span className="font-body text-sm font-light">{location}</span>
              </div>
            </div>

            {/* Quick Specs */}
            <div className="flex flex-wrap gap-10 mb-12">
              <div>
                <div className="font-body text-[10px] tracking-[0.15em] uppercase text-[var(--color-mist)] mb-1">Price</div>
                <div className="font-display text-3xl font-light text-[var(--color-charcoal)]">{formatPrice(price, status)}</div>
              </div>
              <div className="w-px h-12 bg-[var(--color-pearl)] hidden md:block"></div>
              <div>
                <div className="font-body text-[10px] tracking-[0.15em] uppercase text-[var(--color-mist)] mb-1">Bedrooms</div>
                <div className="font-display text-3xl font-light text-[var(--color-charcoal)]">{rooms}</div>
              </div>
              <div className="w-px h-12 bg-[var(--color-pearl)] hidden md:block"></div>
              <div>
                <div className="font-body text-[10px] tracking-[0.15em] uppercase text-[var(--color-mist)] mb-1">Bathrooms</div>
                <div className="font-display text-3xl font-light text-[var(--color-charcoal)]">{bathrooms}</div>
              </div>
              <div className="w-px h-12 bg-[var(--color-pearl)] hidden md:block"></div>
              <div>
                <div className="font-body text-[10px] tracking-[0.15em] uppercase text-[var(--color-mist)] mb-1">Total Area</div>
                <div className="font-display text-3xl font-light text-[var(--color-charcoal)]">{size.toLocaleString()} <span className="text-xl">sq ft</span></div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-16">
              <h3 className="font-display text-2xl font-light text-[var(--color-charcoal)] mb-6">Property Overview</h3>
              <p className="font-body text-sm font-light text-[var(--color-ash)] leading-loose">
                {description}
              </p>
            </div>

            {/* Features */}
            <div className="mb-16">
              <h3 className="font-display text-2xl font-light text-[var(--color-charcoal)] mb-6">Key Features</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
                {features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-gold)] mt-2 flex-shrink-0"></div>
                    <span className="font-body text-sm font-light text-[var(--color-ash)]">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Location / Map Placeholder */}
            <div>
              <h3 className="font-display text-2xl font-light text-[var(--color-charcoal)] mb-6">Location</h3>
              <div className="w-full h-[400px] bg-[var(--color-pearl)] relative flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1600&q=80")', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
                <div className="relative z-10 flex flex-col items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[var(--color-gold)]/20 flex items-center justify-center animate-pulse">
                    <div className="w-4 h-4 rounded-full bg-[var(--color-gold)]"></div>
                  </div>
                  <span className="font-body text-sm tracking-[0.1em] uppercase text-[var(--color-obsidian)] font-medium bg-white/80 backdrop-blur-sm px-4 py-2">
                    {location}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar / Inquiry Form */}
          <div className="lg:w-1/3">
            <div className="sticky top-28 bg-white p-8 shadow-sm border border-[var(--color-pearl)]">
              <h3 className="font-display text-2xl font-light text-[var(--color-charcoal)] mb-6">Inquire About This Property</h3>
              <p className="font-body text-xs font-light text-[var(--color-mist)] mb-8">
                Register your interest to receive the full brochure, floor plans, and arrange a private viewing.
              </p>

              <form className="flex flex-col gap-5">
                <div>
                  <label className="block font-body text-[10px] tracking-[0.1em] uppercase text-[var(--color-mist)] mb-2">Full Name</label>
                  <input type="text" className="w-full bg-[var(--color-surface)] border border-[var(--color-pearl)] px-4 py-3 font-body text-sm focus:border-[var(--color-gold)] focus:outline-none transition-colors" placeholder="e.g. James Smith" />
                </div>
                <div>
                  <label className="block font-body text-[10px] tracking-[0.1em] uppercase text-[var(--color-mist)] mb-2">Email Address</label>
                  <input type="email" className="w-full bg-[var(--color-surface)] border border-[var(--color-pearl)] px-4 py-3 font-body text-sm focus:border-[var(--color-gold)] focus:outline-none transition-colors" placeholder="james@example.com" />
                </div>
                <div>
                  <label className="block font-body text-[10px] tracking-[0.1em] uppercase text-[var(--color-mist)] mb-2">Phone Number</label>
                  <input type="tel" className="w-full bg-[var(--color-surface)] border border-[var(--color-pearl)] px-4 py-3 font-body text-sm focus:border-[var(--color-gold)] focus:outline-none transition-colors" placeholder="+971 50 123 4567" />
                </div>
                <div>
                  <label className="block font-body text-[10px] tracking-[0.1em] uppercase text-[var(--color-mist)] mb-2">Message</label>
                  <textarea rows="4" className="w-full bg-[var(--color-surface)] border border-[var(--color-pearl)] px-4 py-3 font-body text-sm focus:border-[var(--color-gold)] focus:outline-none transition-colors resize-none" defaultValue={`I would like more information about ${title}.`} />
                </div>
                <button type="button" className="w-full py-4 mt-2 bg-[var(--color-obsidian)] text-[var(--color-gold)] font-body text-xs font-medium tracking-[0.12em] uppercase hover:bg-[var(--color-gold)] hover:text-[var(--color-obsidian)] transition-colors duration-300">
                  Request Details
                </button>
              </form>

              {/* Advisor Contact */}
              <div className="mt-8 pt-8 border-t border-[var(--color-pearl)]">
                <div className="font-body text-[10px] tracking-[0.1em] uppercase text-[var(--color-mist)] mb-4">Listed By</div>
                <div className="flex items-center gap-4">
                  <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80" alt="Advisor" className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <div className="font-body text-sm font-medium text-[var(--color-charcoal)]">Alexander Hughes</div>
                    <div className="font-body text-xs font-light text-[var(--color-mist)]">Senior Advisor</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
