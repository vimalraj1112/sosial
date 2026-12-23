import { ogCard, ogContentType, ogSize } from "@/lib/og";

export const alt = "About SOSIAL, one creative partner for marketing and production";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogCard({
    kicker: "About SOSIAL",
    title: "One creative partner for marketing, content and video.",
    description: "Strategy, creative and production working together under one roof.",
    photo: "/assets/images/team-collaboration.jpg",
  });
}
