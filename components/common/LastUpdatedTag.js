import Link from "next/link";
import { formatDisplayDate } from "@/utils/format";

export default function LastUpdatedTag({ author = "Karan", date }) {
  return (
    <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
      <span>
        By{" "}
        <Link href="/about/" className="font-medium text-ink underline decoration-gold/60 underline-offset-4 hover:text-gold">
          {author}
        </Link>
      </span>
      <span aria-hidden="true">·</span>
      <time dateTime={date}>Last updated {formatDisplayDate(date)}</time>
    </div>
  );
}
