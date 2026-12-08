import { Star } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import settings from "@/data/settings.json";
import { getTestimonials } from "@/lib/data";
import { getWebPageSchema, getReviewsSchema } from "@/schemas/jsonLd";
import { formatDisplayDate } from "@/utils/format";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import CtaBannerSection from "@/components/sections/CtaBannerSection";

export const metadata = buildMetadata({
  title: "Client Testimonials & Verified Reviews",
  description:
    "Read verified 5-star reviews from couples, parents, and corporate clients across Haridwar, Rishikesh, and Dehradun. Rated 4.9/5 across 148 reviews.",
  path: "/testimonials",
  keywords: ["karan studios reviews", "wedding photographer reviews haridwar"],
});

export default function TestimonialsPage() {
  const reviews = getTestimonials();

  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          title: metadata.title,
          description: metadata.description,
          path: "/testimonials",
        })}
      />
      <JsonLd data={getReviewsSchema(reviews)} />

      <div className="py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Testimonials", href: "/testimonials/" },
            ]}
          />

          <header className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Rated {settings.aggregateRating.ratingValue}/5 Across {settings.aggregateRating.reviewCount} Reviews
            </p>
            <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
              Verified Client Stories & Words
            </h1>
            <p className="mt-4 text-base text-ink-muted sm:text-lg">
              Honest reflections from weddings, maternity sessions, and leadership summits we have had the privilege to document.
            </p>
          </header>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {reviews.map((rev) => (
              <blockquote
                key={rev.id}
                className="flex flex-col justify-between rounded-3xl border border-border-warm bg-white p-8 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1 text-gold" aria-label={`${rev.rating} out of 5 stars`}>
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-gold" aria-hidden="true" />
                      ))}
                    </div>
                    <time dateTime={rev.datePublished} className="text-xs text-ink-muted">
                      {formatDisplayDate(rev.datePublished)}
                    </time>
                  </div>
                  <p className="mt-4 text-base leading-relaxed text-ink">“{rev.quote}”</p>
                </div>
                <footer className="mt-6 border-t border-border-warm pt-4">
                  <cite className="not-italic font-serif text-xl font-medium text-ink block">
                    {rev.author}
                  </cite>
                  <p className="text-xs text-ink-muted">
                    {rev.service} · {rev.location}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>

      <CtaBannerSection />
    </>
  );
}
