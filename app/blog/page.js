import { buildMetadata } from "@/lib/seo";
import { getBlogs } from "@/lib/data";
import { getWebPageSchema } from "@/schemas/jsonLd";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import BlogCard from "@/components/blog/BlogCard";
import CtaBannerSection from "@/components/sections/CtaBannerSection";

export const metadata = buildMetadata({
  title: "Photography Journal & Wedding Planning Guides",
  description:
    "Original planning guides covering the top wedding venues in Haridwar, pre-wedding prep, best outdoor light seasons, drone tips, and photography pricing.",
  path: "/blog",
  keywords: ["haridwar wedding venues blog", "pre wedding preparation guide", "wedding photography cost india"],
});

export default function BlogIndexPage() {
  const posts = getBlogs();

  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          title: metadata.title,
          description: metadata.description,
          path: "/blog",
          type: "Blog",
        })}
      />

      <div className="py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Blog", href: "/blog/" },
            ]}
          />

          <header className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Journal & Resources
            </p>
            <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
              Planning Guides & Field Notes
            </h1>
            <p className="mt-4 text-base text-ink-muted sm:text-lg">
              Practical advice drawn from 420+ real celebrations across Haridwar, Rishikesh, and Dehradun.
            </p>
          </header>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </div>

      <CtaBannerSection />
    </>
  );
}
