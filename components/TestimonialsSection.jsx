"use client";

import { useState } from "react";
import { testimonials } from "@/data/properties";

function StarRating({ rating }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-3.5 h-3.5 ${i < rating ? "text-[var(--color-gold)]" : "text-[var(--color-pearl)]"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="testimonials"
      className="py-24 bg-[var(--color-ivory)]"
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
              Client Stories
            </span>
            <div className="w-5 h-px bg-[var(--color-gold)]" />
          </div>
          <h2 className="font-display text-5xl md:text-6xl font-light text-[var(--color-charcoal)]">
            Voices of <span className="italic text-[var(--color-gold-muted)]">Trust</span>
          </h2>
        </div>

        {/* Featured Testimonial */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="bg-white p-10 md:p-14 shadow-sm relative animate-fade-in">
            {/* Quote mark */}
            <div
              className="absolute -top-6 left-10 font-display text-9xl text-[var(--color-gold)] leading-none select-none opacity-30"
              aria-hidden="true"
            >
              &ldquo;
            </div>

            <div className="relative">
              <StarRating rating={testimonials[active].rating} />

              <blockquote className="font-display text-2xl md:text-3xl font-light text-[var(--color-charcoal)] leading-relaxed my-8 italic">
                {testimonials[active].quote}
              </blockquote>

              <div className="flex items-center gap-4">
                <img
                  src={testimonials[active].avatar}
                  alt={testimonials[active].name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-[var(--color-pearl)]"
                />
                <div>
                  <div className="font-body text-sm font-medium text-[var(--color-charcoal)]">
                    {testimonials[active].name}
                  </div>
                  <div className="font-body text-xs font-light text-[var(--color-mist)]">
                    {testimonials[active].role}
                  </div>
                  <div className="font-body text-[10px] font-light text-[var(--color-gold)] tracking-[0.1em] uppercase mt-0.5">
                    {testimonials[active].property}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial Thumbnails */}
        <div className="flex justify-center gap-4 flex-wrap">
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              id={`testimonial-tab-${t.id}`}
              onClick={() => setActive(i)}
              className={`flex items-center gap-3 px-5 py-3 border transition-all duration-300 ${
                active === i
                  ? "border-[var(--color-gold)] bg-white shadow-sm"
                  : "border-[var(--color-pearl)] bg-transparent hover:border-[var(--color-mist)]"
              }`}
            >
              <img
                src={t.avatar}
                alt={t.name}
                className="w-9 h-9 rounded-full object-cover"
              />
              <div className="text-left">
                <div className="font-body text-xs font-medium text-[var(--color-charcoal)]">
                  {t.name}
                </div>
                <div className="font-body text-[10px] text-[var(--color-mist)]">{t.role}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
