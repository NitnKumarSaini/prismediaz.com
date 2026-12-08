import LocalSeoPageTemplate, { buildLocalMetadata } from "@/components/sections/LocalSeoPageTemplate";

const SLUG = "wedding-photographer-rishikesh";

export const metadata = buildLocalMetadata(SLUG);

export default function RishikeshWeddingPhotographerPage() {
  return <LocalSeoPageTemplate slug={SLUG} />;
}
