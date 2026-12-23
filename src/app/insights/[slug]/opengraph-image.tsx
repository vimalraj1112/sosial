import { articleBySlug, articles } from "@/data/insights";
import { clip, ogCard, ogContentType, ogSize } from "@/lib/og";

export const alt = "A SOSIAL Insights article";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articleBySlug(slug) ?? articles[0];
  return ogCard({
    kicker: `Insights · ${article.category}`,
    title: article.title,
    description: clip(article.excerpt, 110),
    photo: article.image,
  });
}
