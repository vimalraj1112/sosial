import { ogCard, ogContentType, ogSize } from "@/lib/og";

export const alt = "SOSIAL services: social media, ads, personal branding, websites and video";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogCard({
    kicker: "Our services",
    title: "Social media, ads, websites and video production.",
    description: "Eight services across digital marketing and video production, planned as one.",
    photo: "/assets/images/production-camera.jpg",
  });
}
