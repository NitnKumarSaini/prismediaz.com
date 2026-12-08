import ServicePageTemplate, { buildServiceMetadata } from "@/components/sections/ServicePageTemplate";

const SLUG = "maternity";

export const metadata = buildServiceMetadata(SLUG);

export default function MaternityPage() {
  return <ServicePageTemplate slug={SLUG} />;
}
