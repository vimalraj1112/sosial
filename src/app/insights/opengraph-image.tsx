import { ogCard, ogContentType, ogSize } from "@/lib/og";

export const alt = "SOSIAL Insights: practical marketing notes";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogCard({
    kicker: "Insights",
    title: "Practical marketing notes from the SOSIAL studio.",
    description: "Social media, ads, personal branding, video and websites, explained simply.",
    photo: "/assets/images/insights/social-media-plan.jpg",
  });
}
