import { Check } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { getPackages, getServices } from "@/lib/data";
import { getWebPageSchema } from "@/schemas/jsonLd";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import Button from "@/components/ui/Button";
import InquiryForm from "@/components/forms/InquiryForm";

export const metadata = buildMetadata({
  title: "Wedding & Portrait Photography Packages & Pricing (2026–27)",
  description:
    "Transparent photography pricing in Haridwar, Rishikesh, and Dehradun. Wedding collections from ₹65,000, pre-wedding from ₹28,000, and custom add-ons.",
  path: "/packages",
  keywords: ["wedding photography packages haridwar", "photographer pricing uttarakhand", "pre wedding package cost"],
});

export default function PackagesPage() {
  const { packages, addons } = getPackages();
  const services = getServices();

  return (
    <div className="py-10 sm:py-16">
      <JsonLd
        data={getWebPageSchema({
          title: metadata.title,
          description: metadata.description,
          path: "/packages",
        })}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Packages", href: "/packages/" },
          ]}
        />

        <header className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Transparent Investment
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            Photography Packages & Deliverables
          </h1>
          <p className="mt-4 text-base text-ink-muted sm:text-lg">
            Clear pricing with zero hidden lab or gallery hosting fees. Every wedding collection includes 72-hour sneak peeks and 10-year archival cloud access.
          </p>
        </header>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {packages.map((pkg) => (
            <section
              key={pkg.id}
              className={`flex flex-col rounded-3xl border p-8 ${
                pkg.featured
                  ? "border-gold bg-ink text-cream shadow-xl"
                  : "border-border-warm bg-white text-ink shadow-xs"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className={`text-xs font-semibold uppercase tracking-wider ${pkg.featured ? "text-gold-light" : "text-gold"}`}>
                  {pkg.category}
                </p>
                {pkg.badge && (
                  <span className="rounded-full bg-gold px-3 py-0.5 text-xs font-semibold text-ink">
                    {pkg.badge}
                  </span>
                )}
              </div>

              <h2 className="mt-3 font-serif text-3xl font-medium">{pkg.name}</h2>
              <p className="mt-3 font-serif text-4xl font-semibold">{pkg.price}</p>
              <p className={`mt-3 text-sm leading-relaxed ${pkg.featured ? "text-cream/80" : "text-ink-muted"}`}>
                {pkg.description}
              </p>

              <ul className="mt-6 flex-1 space-y-3 border-t border-current/15 pt-6">
                {pkg.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm">
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${pkg.featured ? "text-gold-light" : "text-gold"}`}
                      aria-hidden="true"
                    />
                    <span className={pkg.featured ? "text-cream/90" : "text-ink-muted"}>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Button
                  href="#package-booking"
                  variant={pkg.featured ? "gold" : "primary"}
                  className="w-full"
                >
                  Reserve {pkg.name}
                </Button>
              </div>
            </section>
          ))}
        </div>

        <section className="mt-16 grid gap-10 lg:grid-cols-12">
          <div className="rounded-3xl border border-border-warm bg-white p-8 lg:col-span-6">
            <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
              Popular Add-Ons & Upgrades
            </h2>
            <div className="mt-6 divide-y divide-border-warm">
              {addons.map((addon) => (
                <div key={addon.name} className="flex items-start justify-between gap-4 py-4">
                  <div>
                    <h3 className="font-medium text-ink">{addon.name}</h3>
                    <p className="text-xs text-ink-muted">{addon.note}</p>
                  </div>
                  <span className="shrink-0 font-serif text-lg font-semibold text-ink">
                    {addon.price}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-border-warm bg-cream-dark/50 p-8 lg:col-span-6">
            <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
              Portrait & Commercial Rates
            </h2>
            <div className="mt-6 divide-y divide-border-warm">
              {services
                .filter((s) => s.slug !== "wedding-photography")
                .map((s) => (
                  <div key={s.slug} className="flex items-center justify-between gap-4 py-3.5">
                    <div>
                      <h3 className="font-medium text-ink">{s.name}</h3>
                      <p className="text-xs text-ink-muted">{s.turnaround}</p>
                    </div>
                    <span className="font-serif text-lg font-semibold text-ink">
                      From {s.startingPrice}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        </section>

        <section id="package-booking" className="mt-16 scroll-mt-24">
          <InquiryForm
            mode="booking"
            title="Request a Custom Wedding or Portrait Proposal"
            subtitle="Have a multi-day itinerary or unique venue? We tailor every collection to your exact ceremony schedule."
          />
        </section>
      </div>
    </div>
  );
}
