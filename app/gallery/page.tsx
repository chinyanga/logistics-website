import { Banner, Cards, Section } from "../../components/ui";
import { img, photos } from "../../lib/data";
export const metadata = { title: "Gallery" };
const captions = ["Warehouse", "Fleet", "Shipping", "Dispatch"];
export default function Gallery() {
  return (<>
    <Banner title="Gallery" text="Our work in pictures." image={img(photos[3])} />
    <Section title="On the job" tone="light"><Cards items={photos.map((p, i) => ({ title: captions[i], text: "Add your own photo and caption.", image: img(p) }))} /></Section>
  </>);
}
