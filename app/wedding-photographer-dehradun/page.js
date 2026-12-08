import LocalSeoPageTemplate, { buildLocalMetadata } from "@/components/sections/LocalSeoPageTemplate";

const SLUG = "wedding-photographer-dehradun";

export const metadata = buildLocalMetadata(SLUG);

export default function DehradunWeddingPhotographerPage() {
  return <LocalSeoPageTemplate slug={SLUG} />;
}
