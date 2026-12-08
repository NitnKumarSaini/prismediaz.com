import Link from "next/link";
import { notFound } from "next/navigation";
import { Sparkles, ArrowLeft } from "lucide-react";
import { getBlogs, getBlogBySlug } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";
import { getBlogPostingSchema, getFaqSchema, getImageObjectsSchema } from "@/schemas/jsonLd";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import SmartImage from "@/components/common/SmartImage";
import LastUpdatedTag from "@/components/common/LastUpdatedTag";
import FaqAccordion from "@/components/common/FaqAccordion";
import CtaBannerSection from "@/components/sections/CtaBannerSection";

export function generateStaticParams() {
  return getBlogs().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return {};

  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.coverImage,
    type: "article",
    keywords: post.keywords,
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt || post.publishedAt,
  });
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const related = getBlogs().filter((item) => item.slug !== slug).slice(0, 2);

  return (
    <>
      <JsonLd data={getBlogPostingSchema(post)} />
      <JsonLd
        data={getImageObjectsSchema([
          { src: post.coverImage, alt: post.coverAlt, title: post.title, width: 1200, height: 750 },
        ])}
      />
      {post.faqs && post.faqs.length > 0 && <JsonLd data={getFaqSchema(post.faqs)} />}

      <article className="py-10 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Blog", href: "/blog/" },
              { name: post.title, href: `/blog/${post.slug}/` },
            ]}
          />

          <header>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              <span>{post.category}</span>
              <span aria-hidden="true">·</span>
              <span className="text-ink-muted">{post.readTime}</span>
            </div>
            <h1 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-5xl sm:leading-[1.12]">
              {post.title}
            </h1>
            <p className="mt-4 text-lg text-ink-muted">{post.excerpt}</p>
            <div className="mt-4">
              <LastUpdatedTag author={post.author} date={post.updatedAt || post.publishedAt} />
            </div>
          </header>

          <figure className="mt-8 overflow-hidden rounded-3xl border border-border-warm bg-cream-dark shadow-md">
            <SmartImage
              src={post.coverImage}
              alt={post.coverAlt}
              width={1200}
              height={750}
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="aspect-[16/10] w-full object-cover"
            />
          </figure>

          {/* AEO Key Takeaway */}
          <section
            aria-label="Key Answer Summary"
            className="mt-8 rounded-2xl border border-gold/35 bg-white p-6 shadow-xs"
          >
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Summary Answer</span>
            </div>
            <p className="mt-2.5 text-base leading-relaxed text-ink">{post.directAnswer}</p>
          </section>

          <div className="mt-10 space-y-8">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
                  {section.heading}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-muted sm:text-lg">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          {post.faqs && post.faqs.length > 0 && (
            <section className="mt-12">
              <h2 className="mb-4 font-serif text-2xl font-medium text-ink sm:text-3xl">
                Quick FAQ
              </h2>
              <FaqAccordion items={post.faqs} />
            </section>
          )}

          <div className="mt-12 border-t border-border-warm pt-8">
            <h2 className="font-serif text-2xl font-medium text-ink">Continue Reading</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}/`}
                  className="rounded-2xl border border-border-warm bg-white p-5 transition-colors hover:border-gold"
                >
                  <p className="text-xs font-semibold text-gold">{item.category}</p>
                  <p className="mt-1 font-serif text-lg font-medium text-ink">{item.title}</p>
                </Link>
              ))}
            </div>
            <div className="mt-6">
              <Link href="/blog/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-gold">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to all guides
              </Link>
            </div>
          </div>
        </div>
      </article>

      <CtaBannerSection />
    </>
  );
}
