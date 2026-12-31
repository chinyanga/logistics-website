import { Banner, Cards, Section } from "../../components/ui";
import { img, photos, services } from "../../lib/data";
export const metadata = { title: "Services" };
export default function Services() {
  return (<>
    <Banner title="Our services" text="From a single parcel to a full load." image={img(photos[1])} />
    <Section title="What we offer" tone="light"><Cards items={services.map((s) => ({ ...s, href: "/contact" }))} /></Section>
  </>);
}
