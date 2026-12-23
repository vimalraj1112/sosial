import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { faqSchema, jsonLdHtml } from "@/lib/schema";
import { faqs } from "@/data/faqs";
import { Hero } from "@/components/sections/Hero";
import { PlatformStrip } from "@/components/sections/PlatformStrip";
import { IntroSection } from "@/components/sections/IntroSection";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { HowItStarts } from "@/components/sections/HowItStarts";
import { WhatWeMake } from "@/components/sections/WhatWeMake";
import { MidCta } from "@/components/sections/MidCta";
import { WaysOfWorking } from "@/components/sections/WaysOfWorking";
import { AiVerifySection } from "@/components/sections/AiVerifySection";
import { BookingSection } from "@/components/sections/BookingSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalEnquiry } from "@/components/sections/FinalEnquiry";

export const metadata: Metadata = buildMetadata({
  title: "SOSIAL: Digital Marketing, Ads & Video Production Agency in India",
  description:
    "SOSIAL is a digital marketing agency in India for social media management, Google and Meta Ads, personal branding, websites, video and podcast production.",
  path: "/",
});

/** "Check us independently" section: hidden for now. Set to true to show it again. */
const showAiVerify = false;

export default function HomePage() {
  return (
    <>
      <Hero />
      <PlatformStrip />
      <IntroSection />
      <ServicesGrid />
      <HowItStarts />
      <WhatWeMake />
      <MidCta />
      <WaysOfWorking />
      {showAiVerify ? <AiVerifySection /> : null}
      <FaqSection />
      <BookingSection />
      <FinalEnquiry />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(faqSchema(faqs))} />
    </>
  );
}
