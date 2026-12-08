import Link from "next/link";
import settings from "@/data/settings.json";
import services from "@/data/services.json";
import locations from "@/data/locations.json";
import { formatPhoneHref } from "@/utils/format";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-warm bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="font-serif text-2xl font-semibold tracking-tight text-cream">
              {settings.siteName}
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-cream/75">
              {settings.description}
            </p>
            <address className="mt-5 not-italic text-xs leading-relaxed text-cream/70 space-y-1">
              <p>{settings.contact.address.streetAddress}</p>
              <p>
                {settings.contact.address.addressLocality}, {settings.contact.address.addressRegion}{" "}
                {settings.contact.address.postalCode}
              </p>
              <p className="pt-1">
                <a href={formatPhoneHref(settings.contact.phone)} className="text-gold-light hover:underline">
                  {settings.contact.phoneDisplay}
                </a>{" "}
                ·{" "}
                <a href={`mailto:${settings.contact.email}`} className="text-gold-light hover:underline">
                  {settings.contact.email}
                </a>
              </p>
            </address>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}/`} className="hover:text-cream transition-colors">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              Service Areas
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
              {locations.map((loc) => (
                <li key={loc.slug}>
                  <Link href={`/${loc.slug}/`} className="hover:text-cream transition-colors">
                    {loc.h1}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="mt-6 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              Studio
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-cream/80">
              <li>
                <Link href="/testimonials/" className="hover:text-cream transition-colors">
                  Client Testimonials
                </Link>
              </li>
              <li>
                <Link href="/packages/" className="hover:text-cream transition-colors">
                  Packages & Pricing
                </Link>
              </li>
              <li>
                <Link href="/faq/" className="hover:text-cream transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              Connect & Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
              <li>
                <Link href="/contact/" className="hover:text-cream transition-colors">
                  Contact & Availability
                </Link>
              </li>
              <li>
                <Link href="/blog/" className="hover:text-cream transition-colors">
                  Journal & Guides
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy/" className="hover:text-cream transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms/" className="hover:text-cream transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <a href="/llms.txt" className="hover:text-cream transition-colors">
                  llms.txt (AI Index)
                </a>
              </li>
              <li>
                <a href="/sitemap.xml" className="hover:text-cream transition-colors">
                  XML Sitemap
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-cream/15 pt-8 text-xs text-cream/60 sm:flex-row sm:items-center">
          <p>
            © {year} {settings.legalName}. All rights reserved.
          </p>
          <p>
            Rated {settings.aggregateRating.ratingValue}/5 across {settings.aggregateRating.reviewCount} verified clients
          </p>
        </div>
      </div>
    </footer>
  );
}
