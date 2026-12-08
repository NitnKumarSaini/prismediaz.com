import ServicePageTemplate, { buildServiceMetadata } from "@/components/sections/ServicePageTemplate";

const SLUG = "event";

export const metadata = buildServiceMetadata(SLUG);

export default function EventPage() {
  return <ServicePageTemplate slug={SLUG} />;
}
