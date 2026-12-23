import type { MetadataRoute } from "next";
import { brand } from "@/data/brand";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SOSIAL: Digital Marketing & Video Production",
    short_name: "SOSIAL",
    description: brand.shortDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#F6F5F9",
    theme_color: "#14141C",
    lang: "en-IN",
    categories: ["business", "marketing"],
    icons: [
      { src: "/assets/brand/sosial-app-icon.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
      { src: "/favicon.ico", sizes: "any", type: "image/x-icon" },
    ],
  };
}
