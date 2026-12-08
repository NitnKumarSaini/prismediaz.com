import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import settings from "@/data/settings.json";
import { getAllFlattenedFaqs, getBlogs } from "@/lib/data";
import { getWebPageSchema, getFaqSchema } from "@/schemas/jsonLd";
import JsonLd from "@/components/seo/JsonLd";
import HeroSection from "@/components/sections/HeroSection";
import StatsSection from "@/components/sections/StatsSection";
import ServicesPreviewSection from "@/components/sections/ServicesPreviewSection";
import FeaturedPortfolioSection from "@/components/sections/FeaturedPortfolioSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import CtaBannerSection from "@/components/sections/CtaBannerSection";
import SectionHeading from "@/components/ui/SectionHeading";
import FaqAccordion from "@/components/common/FaqAccordion";
import BlogCard from "@/components/blog/BlogCard";
import InquiryForm from "@/components/forms/InquiryForm";

export const metadata = buildMetadata({
  title: `${settings.siteName} | Luxury Wedding & Portrait Photography in Haridwar, Rishikesh & Dehradun`,
  description:
    "Award-winning wedding, pre-wedding, maternity, birthday, corporate, and event photographer in Haridwar, Rishikesh, and Dehradun. Transparent packages starting ₹16,000 and 72-hour sneak peeks.",
  path: "/",
  keywords: [
    "wedding photographer haridwar",
    "wedding photographer rishikesh",
    "wedding photographer dehradun",
    "pre wedding photographer haridwar",
    "candid wedding photography uttarakhand",
  ],
});

export default function HomePage() {
  const topFaqs = getAllFlattenedFaqs().slice(0, 4);
  const recentPosts = getBlogs().slice(0, 3);

  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          title: metadata.title,
          description: metadata.description,
          path: "/",
        })}
      />
      <JsonLd data={getFaqSchema(topFaqs)} />

      <HeroSection />
      <StatsSection />
      <ServicesPreviewSection />
      <FeaturedPortfolioSection />
      <TestimonialsSection limit={3} />

      <section className="border-t border-border-warm bg-cream-dark/40 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Planning Guides"
              title="Helpful Articles for Couples & Hosts"
              description="Venue lighting notes, pre-wedding prep checklists, and honest Uttarakhand photography cost breakdowns."
            />
            <Link
              href="/blog/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-gold decoration-2 underline-offset-6 hover:text-gold"
            >
              Read All Guides <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {recentPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Answers"
              title="Frequently Asked Questions"
              description="Clear answers on booking lead times, travel across Uttarakhand, and gallery delivery."
            />
            <div className="mt-8">
              <FaqAccordion items={topFaqs} />
            </div>
            <div className="mt-5">
              <Link href="/faq/" className="text-sm font-semibold text-ink underline decoration-gold underline-offset-4 hover:text-gold">
                View all studio FAQs →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <InquiryForm
              mode="quick"
              title="Quick Availability Inquiry"
              subtitle="Check if your 2026–27 celebration date is open."
            />
          </div>
        </div>
      </section>

      <CtaBannerSection />
    </>
  );
}
