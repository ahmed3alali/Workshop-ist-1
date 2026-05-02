"use client";

import { useState, useMemo } from "react";
import { properties } from "@/data/properties";
import PropertyCard from "./PropertyCard";
import SearchFilter from "./SearchFilter";

const DEFAULT_FILTERS = {
  type: "All Types",
  status: "All",
  rooms: "Any",
  price: "Any Price",
  location: "All Areas",
};

function parsePriceRange(label) {
  if (label === "Any Price") return [0, Infinity];
  if (label === "Under AED 500K") return [0, 500000];
  if (label === "AED 500K – 2M") return [500000, 2000000];
  if (label === "AED 2M – 5M") return [2000000, 5000000];
  if (label === "AED 5M – 10M") return [5000000, 10000000];
  if (label === "AED 10M+") return [10000000, Infinity];
  return [0, Infinity];
}

export default function ListingsSection() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [showAll, setShowAll] = useState(false);

  const handleFilterChange = (key, value) => {
    if (key === "__search") return;
    setFilters((prev) => ({ ...prev, [key]: value }));
    setShowAll(false);
  };

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (filters.type !== "All Types" && p.type !== filters.type) return false;
      if (filters.status !== "All" && p.status !== filters.status) return false;
      if (filters.location !== "All Areas" && !p.location.includes(filters.location.replace(" Road", ""))) return false;

      if (filters.rooms !== "Any") {
        const min = filters.rooms === "6+" ? 6 : parseInt(filters.rooms);
        if (filters.rooms === "6+") {
          if (p.rooms < 6) return false;
        } else {
          if (p.rooms !== min) return false;
        }
      }

      const [minP, maxP] = parsePriceRange(filters.price);
      if (p.price < minP || p.price > maxP) return false;

      return true;
    });
  }, [filters]);

  const displayed = showAll ? filtered : filtered.slice(0, 6);

  return (
    <>
      <SearchFilter filters={filters} onChange={handleFilterChange} />

      <section
        id="listings"
        className="py-24 mx-auto px-6 lg:px-12"
        style={{ maxWidth: "var(--container-max)" }}
      >
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-5 h-px bg-[var(--color-gold)]" />
              <span className="font-body text-xs tracking-[0.18em] uppercase text-[var(--color-gold)] font-medium">
                Featured Listings
              </span>
            </div>
            <h2 className="font-display text-5xl md:text-6xl font-light text-[var(--color-charcoal)] leading-tight underline-gold">
              Exceptional <br />
              <span className="italic">Properties</span>
            </h2>
          </div>
          <p className="font-body text-sm font-light text-[var(--color-mist)] max-w-xs leading-relaxed">
            {filtered.length} {filtered.length === 1 ? "property" : "properties"} match your
            criteria. Each listing has been individually verified by our advisory team.
          </p>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="py-24 text-center">
            <div className="text-4xl mb-4 opacity-20">◈</div>
            <h3 className="font-display text-2xl font-light text-[var(--color-charcoal)] mb-3">
              No properties found
            </h3>
            <p className="font-body text-sm text-[var(--color-mist)] font-light">
              Try adjusting your filters to explore more listings.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayed.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>

            {/* Load More */}
            {filtered.length > 6 && (
              <div className="mt-14 text-center">
                <button
                  id="listings-load-more"
                  onClick={() => setShowAll(!showAll)}
                  className="inline-flex items-center gap-3 px-10 py-4 border border-[var(--color-charcoal)] text-[var(--color-charcoal)] font-body text-xs font-medium tracking-[0.12em] uppercase hover:bg-[var(--color-charcoal)] hover:text-white transition-all duration-300"
                >
                  {showAll ? "Show Less" : `View All ${filtered.length} Properties`}
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </>
  );
}
