import { ogCard, ogContentType, ogSize } from "@/lib/og";

export const alt = "Contact SOSIAL";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogCard({
    kicker: "Contact",
    title: "Big plans for your brand? Let's make them happen.",
    description: "Tell us what you are working on and we will reply with a clear next step.",
    photo: "/assets/images/make/social-media.jpg",
  });
}
