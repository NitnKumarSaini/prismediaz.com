import ServicePageTemplate, { buildServiceMetadata } from "@/components/sections/ServicePageTemplate";

const SLUG = "wedding-photography";

export const metadata = buildServiceMetadata(SLUG);

export default function WeddingPhotographyPage() {
  return <ServicePageTemplate slug={SLUG} />;
}
