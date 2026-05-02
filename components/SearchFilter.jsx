"use client";

import { useState, useRef, useEffect } from "react";

const filterConfig = {
  type: {
    label: "Property Type",
    options: ["All Types", "Apartment", "Villa", "Office"],
  },
  status: {
    label: "Status",
    options: ["All", "For Sale", "For Rent"],
  },
  rooms: {
    label: "Bedrooms",
    options: ["Any", "1", "2", "3", "4", "5", "6+"],
  },
  price: {
    label: "Price Range",
    options: [
      "Any Price",
      "Under AED 500K",
      "AED 500K – 2M",
      "AED 2M – 5M",
      "AED 5M – 10M",
      "AED 10M+",
    ],
  },
  location: {
    label: "Location",
    options: [
      "All Areas",
      "Downtown Dubai",
      "Palm Jumeirah",
      "Dubai Marina",
      "DIFC",
      "Emirates Hills",
      "Business Bay",
      "Sheikh Zayed Road",
      "Jumeirah Bay Island",
    ],
  },
};

function CustomSelect({ id, label, options, value, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  return (
    <div ref={ref} className="relative flex-1 min-w-[140px]">
      <label className="block font-body text-[10px] font-medium tracking-[0.15em] uppercase text-[var(--color-mist)] mb-2">
        {label}
      </label>
      <button
        id={id}
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-2 px-4 py-3 bg-white border border-[var(--color-pearl)] text-[var(--color-charcoal)] font-body text-sm font-light hover:border-[var(--color-gold)] transition-colors duration-200 text-left"
      >
        <span className="truncate">{value}</span>
        <svg
          className={`w-4 h-4 text-[var(--color-gold)] flex-shrink-0 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </button>

      {open && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-[var(--color-pearl)] shadow-xl z-30 max-h-56 overflow-y-auto animate-scale-in">
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => {
                onChange(opt);
                setOpen(false);
              }}
              className={`w-full px-4 py-3 text-left font-body text-sm font-light hover:bg-[var(--color-ivory)] hover:text-[var(--color-gold)] transition-colors duration-150 ${
                value === opt
                  ? "bg-[var(--color-ivory)] text-[var(--color-gold)]"
                  : "text-[var(--color-charcoal)]"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function SearchFilter({ filters, onChange }) {
  return (
    <section
      id="search-filter"
      className="relative z-20 -mt-16 mx-auto px-6 lg:px-12"
      style={{ maxWidth: "var(--container-max)" }}
    >
      <div className="bg-white shadow-2xl shadow-black/10 p-6 lg:p-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-5 h-px bg-[var(--color-gold)]" />
          <span className="font-body text-xs tracking-[0.18em] uppercase text-[var(--color-gold)] font-medium">
            Search Properties
          </span>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 items-end">
          {Object.entries(filterConfig).map(([key, config]) => (
            <CustomSelect
              key={key}
              id={`filter-${key}`}
              label={config.label}
              options={config.options}
              value={filters[key]}
              onChange={(val) => onChange(key, val)}
            />
          ))}

          {/* Search Button */}
          <div className="flex flex-col min-w-[120px]">
            <label className="block font-body text-[10px] font-medium tracking-[0.15em] uppercase text-transparent mb-2">
              &nbsp;
            </label>
            <button
              id="filter-search-btn"
              onClick={() => onChange("__search", true)}
              className="px-6 py-3 bg-[var(--color-obsidian)] text-white font-body text-xs font-medium tracking-[0.12em] uppercase hover:bg-[var(--color-gold)] hover:text-[var(--color-obsidian)] transition-all duration-300 whitespace-nowrap"
            >
              Find Properties
            </button>
          </div>
        </div>

        {/* Active filter pills */}
        <div className="flex flex-wrap gap-2 mt-4">
          {Object.entries(filters).map(([key, val]) => {
            const defaults = {
              type: "All Types",
              status: "All",
              rooms: "Any",
              price: "Any Price",
              location: "All Areas",
            };
            if (!val || val === defaults[key]) return null;
            return (
              <button
                key={key}
                onClick={() => onChange(key, defaults[key])}
                className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--color-ivory)] text-[var(--color-gold-muted)] font-body text-xs hover:bg-[var(--color-pearl)] transition-colors duration-200"
              >
                {val}
                <span className="text-[var(--color-mist)]">×</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
