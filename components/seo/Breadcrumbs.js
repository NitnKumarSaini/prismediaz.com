import Link from "next/link";
import { ChevronRight } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { getBreadcrumbSchema } from "@/schemas/jsonLd";

export default function Breadcrumbs({ items }) {
  if (!items || items.length === 0) return null;

  return (
    <>
      <JsonLd data={getBreadcrumbSchema(items)} />
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium tracking-wide text-ink-muted">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={item.href} className="flex items-center gap-1.5">
                {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-ink-muted/60" aria-hidden="true" />}
                {isLast ? (
                  <span aria-current="page" className="text-ink font-semibold">
                    {item.name}
                  </span>
                ) : (
                  <Link href={item.href} className="hover:text-ink transition-colors">
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
