import Link from "next/link";

function formatPrice(price, status) {
  if (status === "For Rent") {
    return `AED ${price.toLocaleString()}/mo`;
  }
  if (price >= 1000000) {
    return `AED ${(price / 1000000).toFixed(price % 1000000 === 0 ? 0 : 1)}M`;
  }
  return `AED ${price.toLocaleString()}`;
}

export default function PropertyCard({ property }) {
  const { id, title, type, price, location, rooms, bathrooms, size, images, status } = property;

  return (
    <article
      id={`property-card-${id}`}
      className="group bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
    >
      {/* Image Container */}
      <div className="relative overflow-hidden h-64">
        <img
          src={images[0]}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          <span
            className={`px-3 py-1 text-[10px] font-body font-medium tracking-[0.12em] uppercase ${
              status === "For Sale"
                ? "bg-[var(--color-obsidian)] text-[var(--color-gold)]"
                : "bg-[var(--color-gold)] text-[var(--color-obsidian)]"
            }`}
          >
            {status}
          </span>
          <span className="px-3 py-1 bg-white/90 text-[var(--color-charcoal)] text-[10px] font-body font-medium tracking-[0.1em] uppercase">
            {type}
          </span>
        </div>

        {/* Hover CTA */}
        <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-400 translate-y-2 group-hover:translate-y-0">
          <Link
            href={`/properties/${id}`}
            id={`card-view-${id}`}
            className="block text-center py-2.5 bg-[var(--color-gold)] text-[var(--color-obsidian)] font-body text-xs font-medium tracking-[0.12em] uppercase hover:bg-[var(--color-gold-light)] transition-colors duration-200"
          >
            View Details
          </Link>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6">
        {/* Price */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <span className="font-display text-2xl font-light text-[var(--color-charcoal)]">
            {formatPrice(price, status)}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-display text-xl font-light text-[var(--color-charcoal)] mb-2 leading-snug group-hover:text-[var(--color-gold-muted)] transition-colors duration-300">
          {title}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-2 mb-5">
          <svg
            className="w-3.5 h-3.5 text-[var(--color-gold)] flex-shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="font-body text-xs text-[var(--color-mist)] font-light">
            {location}
          </span>
        </div>

        {/* Specs */}
        <div className="flex items-center gap-5 pt-4 border-t border-[var(--color-pearl)]">
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-[var(--color-mist)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
            </svg>
            <span className="font-body text-xs font-light text-[var(--color-mist)]">{rooms} Beds</span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-[var(--color-mist)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
            </svg>
            <span className="font-body text-xs font-light text-[var(--color-mist)]">{bathrooms} Baths</span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-[var(--color-mist)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
            </svg>
            <span className="font-body text-xs font-light text-[var(--color-mist)]">{size.toLocaleString()} sq ft</span>
          </div>
        </div>
      </div>
    </article>
  );
}
