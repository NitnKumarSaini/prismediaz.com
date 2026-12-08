import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SmartImage from "@/components/common/SmartImage";
import { formatDisplayDate } from "@/utils/format";

export default function BlogCard({ post }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border-warm bg-white shadow-xs transition-shadow hover:shadow-md">
      <Link href={`/blog/${post.slug}/`} className="block aspect-[16/10] overflow-hidden bg-cream-dark">
        <SmartImage
          src={post.coverImage}
          alt={post.coverAlt}
          width={1200}
          height={750}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-xs font-medium text-ink-muted">
          <span className="text-gold font-semibold">{post.category}</span>
          <span aria-hidden="true">·</span>
          <span>{post.readTime}</span>
        </div>
        <h3 className="mt-2 font-serif text-xl font-medium leading-snug text-ink group-hover:text-gold transition-colors">
          <Link href={`/blog/${post.slug}/`}>{post.title}</Link>
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted">{post.excerpt}</p>
        <div className="mt-5 flex items-center justify-between border-t border-border-warm pt-4 text-xs text-ink-muted">
          <time dateTime={post.publishedAt}>{formatDisplayDate(post.publishedAt)}</time>
          <Link
            href={`/blog/${post.slug}/`}
            className="inline-flex items-center gap-1 font-semibold text-ink hover:text-gold"
          >
            Read Guide <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
