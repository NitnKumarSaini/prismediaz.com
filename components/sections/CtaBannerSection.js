import Button from "@/components/ui/Button";
import { SectionReveal } from "@/components/animations/MotionPrimitives";
import settings from "@/data/settings.json";
import { formatWhatsappHref } from "@/utils/format";

export default function CtaBannerSection({
  title = "Reserve Your 2026–27 Dates Before Peak Season Fills",
  description = "Share your event date and venue to receive a custom photography & cinema proposal within 4 hours.",
}) {
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="rounded-3xl bg-ink px-6 py-12 text-center text-cream sm:px-12 sm:py-16">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              Limited Commissions Per Month
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl font-serif text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
              {title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-cream/80 sm:text-base">
              {description}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button href="/contact/#book-shoot" variant="gold" size="lg">
                Book a Shoot
              </Button>
              <a
                href={formatWhatsappHref(settings.contact.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-cream/35 px-7 py-3.5 text-sm font-medium text-cream transition-colors hover:bg-cream/10"
              >
                WhatsApp Studio Desk
              </a>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
