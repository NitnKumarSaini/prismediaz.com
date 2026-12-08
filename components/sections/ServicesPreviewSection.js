import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import SmartImage from "@/components/common/SmartImage";
import { SectionReveal } from "@/components/animations/MotionPrimitives";
import services from "@/data/services.json";

export default function ServicesPreviewSection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Our Craft"
            title="Photography Services Built Around Real Stories"
            description="Every celebration deserves tailored pacing, honest color, and transparent pricing—whether an intimate 30-guest Ganga ceremony or a three-day destination gala."
          />
          <Link
            href="/services/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-gold decoration-2 underline-offset-6 hover:text-gold"
          >
            Explore All Services <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <SectionReveal className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border-warm bg-white shadow-xs transition-shadow hover:shadow-md"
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
                <div className="flex items-center justify-between text-xs font-medium text-gold">
                  <span>Starting {service.startingPrice}</span>
                </div>
                <h3 className="mt-2 font-serif text-2xl font-medium text-ink">
                  <Link href={`/services/${service.slug}/`} className="hover:text-gold transition-colors">
                    {service.name}
                  </Link>
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                  {service.tagline}
                </p>
                <div className="mt-4 pt-3 border-t border-border-warm">
                  <Link
                    href={`/services/${service.slug}/`}
                    className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-ink hover:text-gold"
                  >
                    View Guide & Pricing <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </SectionReveal>
      </div>
    </section>
  );
}
