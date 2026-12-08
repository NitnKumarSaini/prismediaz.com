import Link from "next/link";
import { MapPin, Check, Sparkles } from "lucide-react";
import { getLocationBySlug, getLocations, getServices } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";
import { getWebPageSchema, getServiceSchema, getFaqSchema } from "@/schemas/jsonLd";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import SmartImage from "@/components/common/SmartImage";
import LastUpdatedTag from "@/components/common/LastUpdatedTag";
import FaqAccordion from "@/components/common/FaqAccordion";
import InquiryForm from "@/components/forms/InquiryForm";
import Button from "@/components/ui/Button";

export function buildLocalMetadata(slug) {
  const loc = getLocationBySlug(slug);
  if (!loc) return {};
  return buildMetadata({
    title: loc.seo.metaTitle,
    description: loc.seo.metaDescription,
    path: `/${loc.slug}`,
    image: loc.heroImage,
    keywords: loc.seo.keywords,
    modifiedTime: loc.seo.lastUpdated,
  });
}

export default function LocalSeoPageTemplate({ slug }) {
  const loc = getLocationBySlug(slug);
  if (!loc) return null;

  const otherLocations = getLocations().filter((l) => l.slug !== slug);
  const services = getServices().slice(0, 3);
  const pagePath = `/${loc.slug}`;

  return (
    <article className="py-10 sm:py-16">
      <JsonLd
        data={getWebPageSchema({
          title: loc.seo.metaTitle,
          description: loc.seo.metaDescription,
          path: pagePath,
          lastUpdated: loc.seo.lastUpdated,
        })}
      />
      <JsonLd
        data={getServiceSchema({
          name: loc.h1,
          description: loc.aeoSummary,
          path: pagePath,
          areaServed: [loc.city, "Uttarakhand"],
          image: loc.heroImage,
        })}
      />
      <JsonLd data={getFaqSchema(loc.faqs)} />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Services", href: "/services/" },
            { name: loc.h1, href: `/${loc.slug}/` },
          ]}
        />

        <header className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Local Photography Guide · {loc.city}</span>
          </div>
          <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            {loc.h1}
          </h1>
          <p className="mt-3 text-lg text-ink-muted">{loc.subtitle}</p>
          <div className="mt-4">
            <LastUpdatedTag date={loc.seo.lastUpdated} />
          </div>
        </header>

        {/* AEO Local Answer Block */}
        <section
          aria-labelledby="local-aeo-summary"
          className="mt-8 rounded-2xl border border-gold/35 bg-white p-6 shadow-xs sm:p-8"
        >
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Direct Answer</span>
          </div>
          <h2 id="local-aeo-summary" className="mt-2 font-serif text-2xl font-medium text-ink">
            {loc.serviceType} in {loc.city}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink">{loc.aeoSummary}</p>
        </section>

        <figure className="mt-8 overflow-hidden rounded-3xl border border-border-warm bg-cream-dark shadow-md">
          <SmartImage
            src={loc.heroImage}
            alt={loc.heroAlt}
            width={1200}
            height={800}
            priority
            sizes="(max-width: 1024px) 100vw, 960px"
            className="aspect-[3/2] w-full object-cover"
          />
        </figure>

        <section className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <h2 className="font-serif text-3xl font-medium text-ink">
              {loc.localContext.headline}
            </h2>
            {loc.localContext.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="text-base leading-relaxed text-ink-muted">
                {p}
              </p>
            ))}

            <h3 className="pt-4 font-serif text-2xl font-medium text-ink">
              Why Couples Choose Us in {loc.city}
            </h3>
            <ul className="space-y-2.5">
              {loc.localContext.localAdvantages.map((adv) => (
                <li key={adv} className="flex items-start gap-2.5 text-sm text-ink-muted sm:text-base">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>{adv}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-border-warm bg-white p-6">
              <h3 className="font-serif text-2xl font-medium text-ink">
                Popular {loc.city} Venues We Shoot
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
                {loc.localContext.popularVenues.map((venue) => (
                  <li key={venue} className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    <span>{venue}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-col gap-3">
                <Button href="#local-booking" variant="primary">
                  Check {loc.city} Date Availability
                </Button>
                <Button href="/packages/" variant="outline">
                  See Packages & Pricing
                </Button>
              </div>
            </div>
          </aside>
        </section>

        <section className="mt-14">
          <h2 className="font-serif text-3xl font-medium text-ink">
            {loc.city} Photography FAQs
          </h2>
          <div className="mt-6">
            <FaqAccordion items={loc.faqs} />
          </div>
        </section>

        <section id="local-booking" className="mt-14 scroll-mt-24">
          <InquiryForm
            mode="booking"
            defaultService={loc.serviceType}
            title={`Book Your ${loc.city} Photographer`}
            subtitle={`Planning a celebration in ${loc.city}? Share your venue and dates for a tailored quote.`}
          />
        </section>

        <section className="mt-14 grid gap-8 border-t border-border-warm pt-10 md:grid-cols-2">
          <div>
            <h3 className="font-serif text-2xl font-medium text-ink">Nearby Service Locations</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {otherLocations.map((other) => (
                <li key={other.slug}>
                  <Link href={`/${other.slug}/`} className="text-ink-muted underline decoration-gold/50 underline-offset-4 hover:text-ink">
                    {other.h1}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-serif text-2xl font-medium text-ink">Core Services</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}/`} className="text-ink-muted underline decoration-gold/50 underline-offset-4 hover:text-ink">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </article>
  );
}
