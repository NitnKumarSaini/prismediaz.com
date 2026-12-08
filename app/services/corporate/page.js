import ServicePageTemplate, { buildServiceMetadata } from "@/components/sections/ServicePageTemplate";

const SLUG = "corporate";

export const metadata = buildServiceMetadata(SLUG);

export default function CorporatePage() {
  return <ServicePageTemplate slug={SLUG} />;
}
