import { buildMetadata } from "@/lib/seo";
import { getFaqCategories, getAllFlattenedFaqs } from "@/lib/data";
import { getWebPageSchema, getFaqSchema } from "@/schemas/jsonLd";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import FaqAccordion from "@/components/common/FaqAccordion";
import InquiryForm from "@/components/forms/InquiryForm";

export const metadata = buildMetadata({
  title: "Frequently Asked Questions — Booking, Delivery, Travel & Drones",
  description:
    "Clear answers about wedding photography booking timelines, travel across Haridwar, Rishikesh & Dehradun, RAW files, drone rules, and gallery backups.",
  path: "/faq",
  keywords: ["wedding photography faq", "photographer booking questions haridwar"],
});

export default function FaqPage() {
  const categories = getFaqCategories();
  const allFaqs = getAllFlattenedFaqs();

  return (
    <div className="py-10 sm:py-16">
      <JsonLd
        data={getWebPageSchema({
          title: metadata.title,
          description: metadata.description,
          path: "/faq",
          type: "FAQPage",
        })}
      />
      <JsonLd data={getFaqSchema(allFaqs)} />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "FAQ", href: "/faq/" },
          ]}
        />

        <header>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Clear Answers
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-base text-ink-muted sm:text-lg">
            Everything couples, parents, and event planners ask before reserving dates with Karan Studios.
          </p>
        </header>

        <div className="mt-12 space-y-12">
          {categories.map((group) => (
            <section key={group.category}>
              <h2 className="mb-4 font-serif text-2xl font-medium text-ink sm:text-3xl">
                {group.category}
              </h2>
              <FaqAccordion items={group.items} />
            </section>
          ))}
        </div>

        <section className="mt-16">
          <InquiryForm
            mode="quick"
            title="Still Have a Question?"
            subtitle="Send us your question directly and receive a personal response from our studio team."
          />
        </section>
      </div>
    </div>
  );
}
