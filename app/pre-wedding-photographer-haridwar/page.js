import LocalSeoPageTemplate, { buildLocalMetadata } from "@/components/sections/LocalSeoPageTemplate";

const SLUG = "pre-wedding-photographer-haridwar";

export const metadata = buildLocalMetadata(SLUG);

export default function HaridwarPreWeddingPhotographerPage() {
  return <LocalSeoPageTemplate slug={SLUG} />;
}
