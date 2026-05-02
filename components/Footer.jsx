import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-obsidian)] text-white pt-24 pb-10 border-t border-[rgba(201,169,110,0.15)]">
      <div
        className="mx-auto px-6 lg:px-12"
        style={{ maxWidth: "var(--container-max)" }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
          {/* Brand Col */}
          <div className="lg:pr-10">
            <Link href="/" className="inline-block mb-6">
              <span className="font-display text-3xl font-light tracking-wide text-white">
                Estate<span className="text-[var(--color-gold)]">Elite</span>
              </span>
            </Link>
            <p className="font-body text-sm font-light text-[var(--color-mist)] leading-relaxed mb-8">
              The premier destination for the world's most exceptional real estate. We represent discerning clients in the acquisition and sale of luxury properties.
            </p>
            <div className="flex gap-4">
              {/* Social Icons Placeholder */}
              <a href="#" className="w-10 h-10 rounded-full border border-[var(--color-ash)] flex items-center justify-center text-[var(--color-silver)] hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors duration-300">
                <span className="sr-only">Instagram</span>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-[var(--color-ash)] flex items-center justify-center text-[var(--color-silver)] hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors duration-300">
                <span className="sr-only">LinkedIn</span>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-xl font-light text-white mb-6">Company</h4>
            <ul className="space-y-4">
              {['About Us', 'Our Team', 'Careers', 'Press & Media', 'Contact'].map((item) => (
                <li key={item}>
                  <Link href="#" className="font-body text-sm font-light text-[var(--color-mist)] hover:text-[var(--color-gold)] transition-colors duration-200">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-xl font-light text-white mb-6">Services</h4>
            <ul className="space-y-4">
              {['Property Sales', 'Lettings & Management', 'Investment Advisory', 'Off-Plan Projects', 'Market Appraisals'].map((item) => (
                <li key={item}>
                  <Link href="#" className="font-body text-sm font-light text-[var(--color-mist)] hover:text-[var(--color-gold)] transition-colors duration-200">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div id="contact">
            <h4 className="font-display text-xl font-light text-white mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[var(--color-gold)] flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                <span className="font-body text-sm font-light text-[var(--color-mist)]">
                  Level 42, Gate District<br />DIFC, Dubai, UAE
                </span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-[var(--color-gold)] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.48-4.18-7.076-7.076l1.293-.97c.362-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                <a href="tel:+97141234567" className="font-body text-sm font-light text-[var(--color-mist)] hover:text-[var(--color-gold)] transition-colors duration-200">
                  +971 4 123 4567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-[var(--color-gold)] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                <a href="mailto:contact@estateelite.com" className="font-body text-sm font-light text-[var(--color-mist)] hover:text-[var(--color-gold)] transition-colors duration-200">
                  contact@estateelite.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[var(--color-graphite)] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-xs font-light text-[var(--color-ash)]">
            &copy; {new Date().getFullYear()} EstateElite Properties LLC. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="font-body text-xs font-light text-[var(--color-ash)] hover:text-[var(--color-mist)] transition-colors duration-200">
              Privacy Policy
            </Link>
            <Link href="#" className="font-body text-xs font-light text-[var(--color-ash)] hover:text-[var(--color-mist)] transition-colors duration-200">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
