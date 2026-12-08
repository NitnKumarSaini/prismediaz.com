import { buildMetadata } from "@/lib/seo";
import settings from "@/data/settings.json";
import { getWebPageSchema } from "@/schemas/jsonLd";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import LastUpdatedTag from "@/components/common/LastUpdatedTag";

export const metadata = buildMetadata({
  title: "Terms & Conditions",
  description: `Booking terms, copyright usage, delivery timelines, and cancellation guidelines for ${settings.siteName}.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <article className="py-10 sm:py-16">
      <JsonLd
        data={getWebPageSchema({
          title: metadata.title,
          description: metadata.description,
          path: "/terms",
        })}
      />

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Terms & Conditions", href: "/terms/" },
          ]}
        />

        <h1 className="font-serif text-4xl font-medium text-ink">Terms & Conditions</h1>
        <div className="mt-3">
          <LastUpdatedTag date={settings.lastUpdated} />
        </div>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink-muted sm:text-base">
          <section>
            <h2 className="font-serif text-2xl font-medium text-ink">1. Booking & Retainer</h2>
            <p className="mt-2">
              Dates are reserved exclusively upon receipt of a signed service agreement and 30% booking retainer. Verbal holds do not block calendar dates.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-2xl font-medium text-ink">2. Rescheduling & Weather</h2>
            <p className="mt-2">
              In the event of date postponement notified at least 45 days prior, retainers transfer smoothly to the next mutually available date within 12 months. Standalone outdoor pre-wedding shoots include complimentary weather rescheduling.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-2xl font-medium text-ink">3. Delivery & Archival</h2>
            <p className="mt-2">
              Sneak peeks are delivered within 72 hours for weddings; full galleries arrive within 3–4 weeks. Clients receive unlimited personal print and social sharing rights; commercial brand licensing is governed separately by corporate invoices.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
