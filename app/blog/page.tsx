import { Banner, Cards, Section } from "../../components/ui";
import { img, photos, posts } from "../../lib/data";
export const metadata = { title: "Blog" };
export default function Blog() {
  return (<>
    <Banner title="Blog" text="Shipping tips and company news." image={img(photos[0])} />
    <Section title="Latest posts" tone="light"><Cards items={posts.map((p, i) => ({ title: p.title, text: p.body, href: `/blog/${p.slug}`, image: img(photos[i]) }))} /></Section>
  </>);
}
