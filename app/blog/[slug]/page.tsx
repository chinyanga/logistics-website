import { notFound } from "next/navigation";
import { Banner, Section } from "../../../components/ui";
import { img, photos, posts } from "../../../lib/data";
export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));
export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = posts.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  return (<>
    <Banner title={posts[i].title} text="From our blog" image={img(photos[i])} />
    <Section title="The details"><p className="mx-auto max-w-2xl text-lg leading-9">{posts[i].body}</p></Section>
  </>);
}
