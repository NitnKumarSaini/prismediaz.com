import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import SmartImage from "@/components/common/SmartImage";
import { SectionReveal, GalleryHoverCard } from "@/components/animations/MotionPrimitives";
import { getFeaturedPortfolio } from "@/lib/data";

export default function FeaturedPortfolioSection() {
  const featured = getFeaturedPortfolio().slice(0, 4);

  return (
    <section className="border-y border-border-warm bg-cream-dark/50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Selected Stories"
            title="Recent Commissions Across Uttarakhand"
            description="Unhurried portraits, sacred rituals, and candid family energy across Haridwar, Rishikesh, and Dehradun."
          />
          <Link
            href="/portfolio/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-gold decoration-2 underline-offset-6 hover:text-gold"
          >
            View Full Portfolio <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <SectionReveal className="mt-12 grid gap-6 md:grid-cols-2">
          {featured.map((item) => (
            <GalleryHoverCard key={item.id}>
              <article className="group overflow-hidden rounded-2xl border border-border-warm bg-white shadow-xs">
                <Link href="/gallery/" className="block aspect-[16/10] overflow-hidden bg-cream-dark">
                  <SmartImage
                    src={item.coverImage}
                    alt={item.coverAlt}
                    width={item.width}
                    height={item.height}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                    <span className="font-semibold uppercase tracking-wider text-gold">{item.category}</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.location}
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.story}</p>
                </div>
              </article>
            </GalleryHoverCard>
          ))}
        </SectionReveal>
      </div>
    </section>
  );
}
