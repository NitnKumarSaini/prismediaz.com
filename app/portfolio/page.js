import Link from "next/link";
import { MapPin, Camera } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { getPortfolio } from "@/lib/data";
import { getWebPageSchema, getImageObjectsSchema } from "@/schemas/jsonLd";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import SmartImage from "@/components/common/SmartImage";
import CtaBannerSection from "@/components/sections/CtaBannerSection";

export const metadata = buildMetadata({
  title: "Portfolio — Real Weddings, Pre-Weddings & Editorial Stories",
  description:
    "Explore curated wedding, pre-wedding, maternity, corporate, and cultural gala stories captured across Haridwar, Rishikesh, and Dehradun.",
  path: "/portfolio",
  keywords: ["wedding photography portfolio", "haridwar wedding stories", "rishikesh couple shoot portfolio"],
});

export default function PortfolioPage() {
  const stories = getPortfolio();

  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          title: metadata.title,
          description: metadata.description,
          path: "/portfolio",
          type: "CollectionPage",
        })}
      />
      <JsonLd
        data={getImageObjectsSchema(
          stories.map((item) => ({
            src: item.coverImage,
            alt: item.coverAlt,
            title: item.title,
            width: item.width,
            height: item.height,
          }))
        )}
      />

      <div className="py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Portfolio", href: "/portfolio/" },
            ]}
          />

          <header className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Editorial Archive
              </p>
              <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                Curated Stories & Real Commissions
              </h1>
              <p className="mt-4 text-base text-ink-muted sm:text-lg">
                Full-day narratives spanning Haridwar ghats, Rishikesh riverside resorts, and Dehradun heritage estates.
              </p>
            </div>
            <Link
              href="/gallery/"
              className="text-sm font-semibold text-ink underline decoration-gold decoration-2 underline-offset-6 hover:text-gold"
            >
              Open Filterable Lightbox Gallery →
            </Link>
          </header>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {stories.map((item, idx) => (
              <article
                key={item.id}
                className="overflow-hidden rounded-3xl border border-border-warm bg-white shadow-xs"
              >
                <div className="aspect-[16/10] overflow-hidden bg-cream-dark">
                  <SmartImage
                    src={item.coverImage}
                    alt={item.coverAlt}
                    width={item.width}
                    height={item.height}
                    priority={idx < 2}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium">
                    <span className="uppercase tracking-wider text-gold font-semibold">{item.category}</span>
                    <span className="inline-flex items-center gap-1 text-ink-muted">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.location}
                    </span>
                  </div>
                  <h2 className="mt-2 font-serif text-2xl font-medium text-ink sm:text-3xl">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                    {item.story}
                  </p>
                  <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-ink-muted">
                    <Camera className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    {item.cameraNote}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <CtaBannerSection />
    </>
  );
}
