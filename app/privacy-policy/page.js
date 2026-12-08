import { buildMetadata } from "@/lib/seo";
import settings from "@/data/settings.json";
import { getWebPageSchema } from "@/schemas/jsonLd";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import LastUpdatedTag from "@/components/common/LastUpdatedTag";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: `Privacy policy explaining how ${settings.siteName} collects, stores, and protects client inquiry details and private photo galleries.`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <article className="py-10 sm:py-16">
      <JsonLd
        data={getWebPageSchema({
          title: metadata.title,
          description: metadata.description,
          path: "/privacy-policy",
        })}
      />

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Privacy Policy", href: "/privacy-policy/" },
          ]}
        />

        <h1 className="font-serif text-4xl font-medium text-ink">Privacy Policy</h1>
        <div className="mt-3">
          <LastUpdatedTag date={settings.lastUpdated} />
        </div>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink-muted sm:text-base">
          <section>
            <h2 className="font-serif text-2xl font-medium text-ink">1. Information We Collect</h2>
            <p className="mt-2">
              When you submit a booking or contact inquiry on {settings.siteName}, we collect only the details you provide—such as your name, email address, phone number, event date, and venue city—solely to respond to your inquiry and coordinate photography services.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-2xl font-medium text-ink">2. Client Gallery Privacy</h2>
            <p className="mt-2">
              All delivered client photo galleries are password-protected by default. We never publish recognizable client portraits for portfolio or social media use without explicit written or contractual consent, and private ceremonies can opt into strict non-publication agreements.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-2xl font-medium text-ink">3. Analytics & Cookies</h2>
            <p className="mt-2">
              We use privacy-respecting aggregate analytics only to measure website performance and page helpfulness. We never sell or rent client contact information to third parties.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-2xl font-medium text-ink">4. Contact for Data Requests</h2>
            <p className="mt-2">
              To request deletion or correction of your inquiry records, email{" "}
              <a href={`mailto:${settings.contact.email}`} className="text-ink underline">
                {settings.contact.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
