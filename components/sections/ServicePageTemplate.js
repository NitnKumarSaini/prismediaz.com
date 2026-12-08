import Link from "next/link";
import { Check, Clock, Sparkles } from "lucide-react";
import { getServiceBySlug, getServices, getLocations } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";
import { getWebPageSchema, getServiceSchema, getFaqSchema, getImageObjectsSchema } from "@/schemas/jsonLd";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import SmartImage from "@/components/common/SmartImage";
import LastUpdatedTag from "@/components/common/LastUpdatedTag";
import FaqAccordion from "@/components/common/FaqAccordion";
import InquiryForm from "@/components/forms/InquiryForm";
import Button from "@/components/ui/Button";

export function buildServiceMetadata(slug) {
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return buildMetadata({
    title: service.seo.metaTitle,
    description: service.seo.metaDescription,
    path: `/services/${service.slug}`,
    image: service.heroImage,
    keywords: service.seo.keywords,
    modifiedTime: service.seo.lastUpdated,
  });
}

export default function ServicePageTemplate({ slug }) {
  const service = getServiceBySlug(slug);
  if (!service) return null;

  const otherServices = getServices().filter((s) => s.slug !== slug).slice(0, 3);
  const localAreas = getLocations();
  const pagePath = `/services/${service.slug}`;

  return (
    <article className="py-10 sm:py-16">
      <JsonLd
        data={getWebPageSchema({
          title: service.seo.metaTitle,
          description: service.seo.metaDescription,
          path: pagePath,
          lastUpdated: service.seo.lastUpdated,
        })}
      />
      <JsonLd
        data={getServiceSchema({
          name: service.name,
          description: service.aeoDirectAnswer,
          path: pagePath,
          price: service.numericPrice,
          image: service.heroImage,
        })}
      />
      <JsonLd data={getFaqSchema(service.faqs)} />
      <JsonLd
        data={getImageObjectsSchema([
          { src: service.heroImage, alt: service.heroAlt, title: service.name, width: 1200, height: 800 },
        ])}
      />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Services", href: "/services/" },
            { name: service.name, href: `/services/${service.slug}/` },
          ]}
        />

        <header className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Specialized Photography Service
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            {service.name}
          </h1>
          <p className="mt-3 text-lg text-ink-muted">{service.tagline}</p>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <LastUpdatedTag date={service.seo.lastUpdated} />
            <span className="inline-flex items-center gap-1.5 rounded-full bg-cream-dark px-3 py-1 text-xs font-medium text-ink">
              <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              {service.turnaround}
            </span>
          </div>
        </header>

        {/* AEO Direct Answer Block */}
        <section
          aria-labelledby="aeo-direct-answer"
          className="mt-8 rounded-2xl border border-gold/35 bg-white p-6 shadow-xs sm:p-8"
        >
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Quick Overview</span>
          </div>
          <h2 id="aeo-direct-answer" className="mt-2 font-serif text-2xl font-medium text-ink">
            {service.aeoQuestion}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink">{service.aeoDirectAnswer}</p>
        </section>

        <figure className="mt-8 overflow-hidden rounded-3xl border border-border-warm bg-cream-dark shadow-md">
          <SmartImage
            src={service.heroImage}
            alt={service.heroAlt}
            width={1200}
            height={800}
            priority
            sizes="(max-width: 1024px) 100vw, 960px"
            className="aspect-[3/2] w-full object-cover"
          />
          <figcaption className="border-t border-border-warm bg-white px-5 py-3 text-xs text-ink-muted">
            {service.heroAlt}
          </figcaption>
        </figure>

        {/* Detailed Explanation & How It Works */}
        <section className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-3xl font-medium text-ink">
              How Our {service.name} Experience Works
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              {service.detailedExplanation}
            </p>

            <ol className="mt-8 space-y-5">
              {service.howItWorks.map((item, idx) => (
                <li key={item.step} className="flex gap-4 rounded-2xl border border-border-warm bg-white p-5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink font-serif text-sm font-semibold text-cream">
                    {idx + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-medium text-ink">{item.step}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-border-warm bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Transparent Investment
              </p>
              <p className="mt-2 font-serif text-3xl font-semibold text-ink">
                Starting {service.startingPrice}
              </p>
              <p className="mt-1 text-xs text-ink-muted">{service.turnaround}</p>

              <h3 className="mt-6 text-xs font-semibold uppercase tracking-wider text-ink">
                Included Deliverables
              </h3>
              <ul className="mt-3 space-y-2.5">
                {service.deliverables.map((del) => (
                  <li key={del} className="flex items-start gap-2.5 text-sm text-ink-muted">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col gap-3">
                <Button href="#service-booking" variant="primary">
                  Book {service.name}
                </Button>
                <Button href="/packages/" variant="outline">
                  Compare Full Packages
                </Button>
              </div>
            </div>

            <div className="rounded-2xl border border-border-warm bg-cream-dark/60 p-6">
              <h3 className="font-serif text-xl font-medium text-ink">Key Benefits</h3>
              <ul className="mt-3 space-y-2.5">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-ink-muted">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-ink" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </section>

        {/* FAQs */}
        <section className="mt-14">
          <h2 className="font-serif text-3xl font-medium text-ink">
            {service.name} FAQs
          </h2>
          <div className="mt-6">
            <FaqAccordion items={service.faqs} />
          </div>
        </section>

        {/* Booking CTA Form */}
        <section id="service-booking" className="mt-14 scroll-mt-24">
          <InquiryForm
            mode="booking"
            defaultService={service.name}
            title={`Book Your ${service.name} Session`}
            subtitle="Share your dates and venue to receive availability and a custom quote within 4 hours."
          />
        </section>

        {/* Internal Linking: Local Service Areas & Related Services */}
        <section className="mt-14 grid gap-8 border-t border-border-warm pt-10 md:grid-cols-2">
          <div>
            <h3 className="font-serif text-2xl font-medium text-ink">Local Coverage Guides</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {localAreas.map((loc) => (
                <li key={loc.slug}>
                  <Link href={`/${loc.slug}/`} className="text-ink-muted underline decoration-gold/50 underline-offset-4 hover:text-ink">
                    {loc.h1}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-serif text-2xl font-medium text-ink">Explore Other Services</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {otherServices.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}/`} className="text-ink-muted underline decoration-gold/50 underline-offset-4 hover:text-ink">
                    {s.name} — Starting {s.startingPrice}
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
