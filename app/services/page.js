import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { getServices, getLocations } from "@/lib/data";
import { getWebPageSchema } from "@/schemas/jsonLd";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import SmartImage from "@/components/common/SmartImage";
import InquiryForm from "@/components/forms/InquiryForm";

export const metadata = buildMetadata({
  title: "Photography Services — Wedding, Pre-Wedding, Maternity, Corporate & Events",
  description:
    "Explore editorial photography services in Haridwar, Rishikesh, and Dehradun: Wedding, Pre-Wedding, Maternity, Birthday, Corporate, and Event coverage.",
  path: "/services",
  keywords: ["photography services haridwar", "wedding photography uttarakhand", "corporate photographer dehradun"],
});

export default function ServicesPage() {
  const services = getServices();
  const locations = getLocations();

  return (
    <div className="py-10 sm:py-16">
      <JsonLd
        data={getWebPageSchema({
          title: metadata.title,
          description: metadata.description,
          path: "/services",
        })}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Services", href: "/services/" },
          ]}
        />

        <header className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Services & Craft
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            Photography Services Designed Around Story, Light & Ease
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
            Every category includes clear deliverables, dual-camera redundancy, color-calibrated editing, and direct answers to your planning questions.
          </p>
        </header>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border-warm bg-white shadow-xs"
            >
              <Link href={`/services/${service.slug}/`} className="block aspect-[3/2] overflow-hidden bg-cream-dark">
                <SmartImage
                  src={service.heroImage}
                  alt={service.heroAlt}
                  width={1200}
                  height={800}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold text-gold">Starting {service.startingPrice}</p>
                <h2 className="mt-2 font-serif text-2xl font-medium text-ink">
                  <Link href={`/services/${service.slug}/`} className="hover:text-gold transition-colors">
                    {service.name}
                  </Link>
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                  {service.aeoDirectAnswer}
                </p>
                <div className="mt-5 border-t border-border-warm pt-4">
                  <Link
                    href={`/services/${service.slug}/`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink hover:text-gold"
                  >
                    Read Full Service Guide <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <section className="mt-16 rounded-2xl border border-border-warm bg-cream-dark/50 p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            Dedicated Local Photography Guides
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            Explore venue-specific lighting notes and travel-free local coverage across Uttarakhand:
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {locations.map((loc) => (
              <Link
                key={loc.slug}
                href={`/${loc.slug}/`}
                className="rounded-xl border border-border-warm bg-white p-4 text-sm font-medium text-ink transition-colors hover:border-gold hover:text-gold"
              >
                {loc.h1} →
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <InquiryForm
            mode="quick"
            title="Need Help Choosing the Right Coverage?"
            subtitle="Tell us your event type and dates, and we will recommend the ideal package."
          />
        </section>
      </div>
    </div>
  );
}
