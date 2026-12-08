import LocalSeoPageTemplate, { buildLocalMetadata } from "@/components/sections/LocalSeoPageTemplate";

const SLUG = "wedding-photographer-haridwar";

export const metadata = buildLocalMetadata(SLUG);

export default function HaridwarWeddingPhotographerPage() {
  return <LocalSeoPageTemplate slug={SLUG} />;
}
