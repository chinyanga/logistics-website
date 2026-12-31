import Carousel from "../components/Carousel";
import { Cards, Section } from "../components/ui";
import { services } from "../lib/data";
export default function Home() {
  return (<>
    <Carousel />
    <Section title="Our services" tone="light"><Cards items={services.map((s) => ({ ...s, href: "/services" }))} /></Section>
    <Section title="How it works" tone="grad"><Cards items={[{ icon: "📝", title: "1. Request", text: "Tell us what you need moved." }, { icon: "💬", title: "2. Quote", text: "We confirm the price and timing." }, { icon: "✅", title: "3. Deliver", text: "We collect, move and deliver." }]} /></Section>
    <Section title="Why choose us"><Cards items={[{ icon: "⏱️", title: "Planned timing", text: "Clear schedules agreed up front." }, { icon: "🛡️", title: "Careful handling", text: "Your goods are secured and checked." }, { icon: "📞", title: "Easy contact", text: "Reach us by phone, email or WhatsApp." }]} /></Section>
  </>);
}
