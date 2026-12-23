import { brand, siteUrl } from "@/data/brand";
import { services } from "@/data/services";
import { articles } from "@/data/insights";

/**
 * /llms.txt: a plain-text summary of the site for AI assistants and AI search
 * (ChatGPT, Perplexity, Gemini, Claude), following the llmstxt.org format.
 */
export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${brand.name}`,
    "",
    `> ${brand.shortDescription}`,
    "",
    `${brand.tagline} Based in ${brand.location}. Contact: ${brand.email}, ${brand.phoneLabel}.`,
    "",
    "## Services",
    "",
    ...services.map((s) => `- [${s.name}](${siteUrl}/services/${s.slug}): ${s.summary}`),
    "",
    "## Company",
    "",
    `- [Home](${siteUrl}/): Overview of SOSIAL and what we make`,
    `- [About](${siteUrl}/about): Who we are, our values and how we work`,
    `- [Services](${siteUrl}/services): All services across digital marketing and video production`,
    `- [Contact](${siteUrl}/contact): Start a project or book a call`,
    "",
    "## Insights",
    "",
    ...articles.map((a) => `- [${a.title}](${siteUrl}/insights/${a.slug}): ${a.excerpt}`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
