import { Check, Award } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import settings from "@/data/settings.json";
import { getWebPageSchema } from "@/schemas/jsonLd";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import SmartImage from "@/components/common/SmartImage";
import LastUpdatedTag from "@/components/common/LastUpdatedTag";
import Button from "@/components/ui/Button";
import CtaBannerSection from "@/components/sections/CtaBannerSection";

export const metadata = buildMetadata({
  title: `About ${settings.founder.name} & ${settings.siteName}`,
  description:
    "Meet Karan, principal wedding and editorial photographer in Haridwar with 10+ years of experience and 420+ weddings documented across Uttarakhand and India.",
  path: "/about",
  image: settings.founder.image,
  keywords: ["karan photographer", "haridwar photography studio", "about karan studios"],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          title: metadata.title,
          description: metadata.description,
          path: "/about",
          type: "AboutPage",
        })}
      />

      <div className="py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "About", href: "/about/" },
            ]}
          />

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-border-warm bg-cream-dark shadow-lg">
                <SmartImage
                  src={settings.founder.image}
                  alt={settings.founder.imageAlt}
                  width={800}
                  height={1000}
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Founder & Principal Artist
              </p>
              <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                {settings.founder.name}
              </h1>
              <p className="mt-2 text-base font-medium text-ink-muted">
                {settings.founder.jobTitle} · Est. {settings.foundedYear} in Haridwar
              </p>
              <div className="mt-3">
                <LastUpdatedTag date={settings.lastUpdated} />
              </div>

              <p className="mt-6 text-base leading-relaxed text-ink sm:text-lg">
                {settings.founder.bio}
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                We founded {settings.siteName} around one conviction: wedding and portrait photographs should age like heirloom literature—never dependent on heavy filters or awkward choreography. From quiet morning haldi courtyards in Haridwar to mist-washed Himalayan vows in Rishikesh and Dehradun, we preserve real emotion in honest natural light.
              </p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {settings.founder.credentials.map((cred) => (
                  <li key={cred} className="flex items-start gap-2.5 rounded-xl border border-border-warm bg-white p-3.5 text-sm text-ink">
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    <span>{cred}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button href="/contact/#book-shoot" variant="primary">
                  Schedule a Studio Coffee or Call
                </Button>
                <Button href="/portfolio/" variant="outline">
                  Explore Selected Stories
                </Button>
              </div>
            </div>
          </div>

          <section className="mt-16 grid gap-6 rounded-3xl border border-border-warm bg-white p-8 md:grid-cols-3">
            <div>
              <h2 className="font-serif text-2xl font-medium text-ink">Dual-Card Redundancy</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Every camera records simultaneously onto two memory cards, followed by same-night triple RAID & encrypted cloud backup.
              </p>
            </div>
            <div>
              <h2 className="font-serif text-2xl font-medium text-ink">Silent Ceremony Presence</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                We shoot sacred pheras and Anand Karaj rituals with silent electronic shutters and fast prime glass—zero intrusive flash blasts.
              </p>
            </div>
            <div>
              <h2 className="font-serif text-2xl font-medium text-ink">Honest Turnaround</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Every wedding includes 45+ sneak peeks in 72 hours and complete color-graded galleries in 3–4 weeks.
              </p>
            </div>
          </section>
        </div>
      </div>

      <CtaBannerSection />
    </>
  );
}
