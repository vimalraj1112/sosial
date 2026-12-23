import { brand } from "@/data/brand";
import { ogCard, ogContentType, ogSize } from "@/lib/og";

export const alt = "SOSIAL: digital marketing, ads and video production agency in India";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogCard({
    kicker: "Digital marketing · Ads · Video",
    title: "Marketing with clarity. Creative with purpose.",
    description: brand.positioning,
    photo: "/assets/images/team-strategy.jpg",
  });
}
