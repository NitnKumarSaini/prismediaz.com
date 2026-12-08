import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import Button from "@/components/ui/Button";
import SmartImage from "@/components/common/SmartImage";
import { HeroReveal } from "@/components/animations/MotionPrimitives";
import settings from "@/data/settings.json";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border-warm bg-cream pt-10 pb-16 sm:pt-14 sm:pb-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-6">
          <HeroReveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-border-warm bg-white px-3.5 py-1.5 text-xs font-medium text-ink-muted">
              <Star className="h-3.5 w-3.5 fill-gold text-gold" aria-hidden="true" />
              <span>
                Rated {settings.aggregateRating.ratingValue}/5 ({settings.aggregateRating.reviewCount} verified reviews) · Haridwar & Uttarakhand
              </span>
            </div>

            <h1 className="mt-6 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl lg:text-6xl lg:leading-[1.06]">
              Timeless Wedding & Editorial Photography Rooted in Light.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {settings.description} Receive 45+ curated sneak peeks in 72 hours and archival galleries built to outlast trends.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href="/contact/#book-shoot" variant="primary" size="lg">
                Book a Consultation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/packages/" variant="outline" size="lg">
                View Packages
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-ink-muted">
              <span>Serving:</span>
              <Link href="/wedding-photographer-haridwar/" className="text-ink underline decoration-gold/60 underline-offset-4 hover:text-gold">
                Haridwar
              </Link>
              <Link href="/wedding-photographer-rishikesh/" className="text-ink underline decoration-gold/60 underline-offset-4 hover:text-gold">
                Rishikesh
              </Link>
              <Link href="/wedding-photographer-dehradun/" className="text-ink underline decoration-gold/60 underline-offset-4 hover:text-gold">
                Dehradun
              </Link>
              <Link href="/pre-wedding-photographer-haridwar/" className="text-ink underline decoration-gold/60 underline-offset-4 hover:text-gold">
                Pre-Wedding Shoots
              </Link>
            </div>
          </HeroReveal>
        </div>

        <div className="lg:col-span-6">
          <HeroReveal delay={0.12}>
            <div className="relative overflow-hidden rounded-3xl border border-border-warm bg-ink shadow-xl">
              <SmartImage
                src="/images/joshua-tree-adventure-elopement-ideas_0020.webp"
                alt="Editorial golden-hour wedding portrait captured beside the Ganges in Haridwar by Karan Studios"
                width={1600}
                height={1000}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="aspect-[16/11] w-full object-cover"
              />
            </div>
          </HeroReveal>
        </div>
      </div>
    </section>
  );
}
