import { serviceBySlug, services } from "@/data/services";
import { clip, ogCard, ogContentType, ogSize } from "@/lib/og";

export const alt = "A SOSIAL service";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = serviceBySlug(slug) ?? services[0];
  return ogCard({
    kicker: "SOSIAL services",
    title: service.name,
    description: clip(service.tagline),
    photo: service.photo,
  });
}
