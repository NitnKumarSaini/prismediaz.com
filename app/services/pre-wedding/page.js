import ServicePageTemplate, { buildServiceMetadata } from "@/components/sections/ServicePageTemplate";

const SLUG = "pre-wedding";

export const metadata = buildServiceMetadata(SLUG);

export default function PreWeddingPage() {
  return <ServicePageTemplate slug={SLUG} />;
}
