import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import settings from "@/data/settings.json";
import { getWebPageSchema } from "@/schemas/jsonLd";
import { formatPhoneHref, formatWhatsappHref } from "@/utils/format";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import InquiryForm from "@/components/forms/InquiryForm";

export const metadata = buildMetadata({
  title: "Contact & Book a Photography Session | Haridwar Studio",
  description:
    "Check 2026–27 availability, request a custom photography quote, or visit Karan Studios at Ranipur More, Haridwar. Replies within 4 business hours.",
  path: "/contact",
  keywords: ["book wedding photographer haridwar", "contact karan studios", "photography studio haridwar"],
});

export default function ContactPage() {
  return (
    <div className="py-10 sm:py-16">
      <JsonLd
        data={getWebPageSchema({
          title: metadata.title,
          description: metadata.description,
          path: "/contact",
          type: "ContactPage",
        })}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Contact", href: "/contact/" },
          ]}
        />

        <header className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Bookings & Inquiries
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            Let’s Talk About Your Celebration
          </h1>
          <p className="mt-4 text-base text-ink-muted sm:text-lg">
            Reach out for wedding, pre-wedding, maternity, or corporate availability across Haridwar, Rishikesh, Dehradun, and destination venues.
          </p>
        </header>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-border-warm bg-white p-8 shadow-xs space-y-6">
              <div>
                <h2 className="font-serif text-2xl font-medium text-ink">Haridwar Flagship Studio</h2>
                <p className="mt-2 flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>
                    {settings.contact.address.streetAddress},{" "}
                    {settings.contact.address.addressLocality},{" "}
                    {settings.contact.address.addressRegion}{" "}
                    {settings.contact.address.postalCode}
                  </span>
                </p>
              </div>

              <div className="space-y-3 border-t border-border-warm pt-5 text-sm">
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <a href={formatPhoneHref(settings.contact.phone)} className="font-medium text-ink hover:text-gold">
                    {settings.contact.phoneDisplay}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <a href={`mailto:${settings.contact.email}`} className="font-medium text-ink hover:text-gold">
                    {settings.contact.email}
                  </a>
                </p>
                <p className="flex items-center gap-2.5 text-ink-muted">
                  <Clock className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>Mon – Sat · 10:00 AM – 7:30 PM IST (Sundays by appointment)</span>
                </p>
              </div>

              <div className="border-t border-border-warm pt-5">
                <a
                  href={formatWhatsappHref(settings.contact.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-800 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-900"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Message Directly on WhatsApp
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-border-warm bg-cream-dark/60 p-6">
              <h3 className="font-serif text-xl font-medium text-ink">Primary Service Areas</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {settings.contact.serviceAreas.join(" · ")} — plus destination weddings across India.
              </p>
            </div>
          </div>

          <div id="book-shoot" className="scroll-mt-24 lg:col-span-7">
            <InquiryForm
              mode="booking"
              title="Book a Shoot / Request Custom Quote"
              subtitle="Fill out your ceremony dates and city below. We reply within 4 business hours with availability and package details."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
