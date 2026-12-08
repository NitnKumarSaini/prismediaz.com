import Link from "next/link";
import { Star, ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { SectionReveal } from "@/components/animations/MotionPrimitives";
import testimonials from "@/data/testimonials.json";

export default function TestimonialsSection({ limit = 3 }) {
  const items = testimonials.slice(0, limit);

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Kind Words"
            title="Trusted by 420+ Couples & Families"
            description="Authentic reviews from couples, parents, and corporate teams across Haridwar, Rishikesh, and Dehradun."
          />
          <Link
            href="/testimonials/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-gold decoration-2 underline-offset-6 hover:text-gold"
          >
            Read All Reviews <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <SectionReveal className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((rev) => (
            <blockquote
              key={rev.id}
              className="flex flex-col justify-between rounded-2xl border border-border-warm bg-white p-6 shadow-xs"
            >
              <div>
                <div className="flex gap-1 text-gold" aria-label={`${rev.rating} out of 5 stars`}>
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-gold" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink sm:text-base">
                  “{rev.quote}”
                </p>
              </div>
              <footer className="mt-6 border-t border-border-warm pt-4">
                <cite className="not-italic font-serif text-lg font-semibold text-ink block">
                  {rev.author}
                </cite>
                <p className="text-xs text-ink-muted">
                  {rev.service} · {rev.location}
                </p>
              </footer>
            </blockquote>
          ))}
        </SectionReveal>
      </div>
    </section>
  );
}
