import ServicePageTemplate, { buildServiceMetadata } from "@/components/sections/ServicePageTemplate";

const SLUG = "birthday";

export const metadata = buildServiceMetadata(SLUG);

export default function BirthdayPage() {
  return <ServicePageTemplate slug={SLUG} />;
}
