import { Banner, Cards, Section } from "../../components/ui";
import { company, img, photos } from "../../lib/data";
export const metadata = { title: "About" };
export default function About() {
  return (<>
    <Banner title="About us" text={`${company.name} helps businesses move goods with confidence.`} image={img(photos[2])} />
    <Section title="What drives us" tone="light"><Cards items={[{ icon: "🎯", title: "Mission", text: "To move goods safely and on time." }, { icon: "👁️", title: "Vision", text: "To be a logistics partner businesses trust." }, { icon: "🤝", title: "Values", text: "Honesty, safety and reliability." }]} /></Section>
    <Section title="Our commitment" tone="grad"><p className="mx-auto max-w-2xl text-center text-lg">We keep you informed from collection to delivery, and plan each load around your needs.</p></Section>
  </>);
}
