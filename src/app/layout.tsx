import type { Metadata, Viewport } from "next";
import { Archivo, Inter, Plus_Jakarta_Sans } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { brand, siteUrl, socialProfiles } from "@/data/brand";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FooterCta } from "@/components/layout/FooterCta";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { SplashIntro } from "@/components/layout/SplashIntro";
import { SiteCursor } from "@/components/ui/SiteCursor";
import { RevealController } from "@/components/motion/RevealController";
import { SectionRail } from "@/components/motion/SectionRail";
import { jsonLdHtml, organizationId, websiteId } from "@/lib/schema";

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

/** Wide display face used only by the pinned section titles (SectionRail). */
const railFont = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  axes: ["wdth"],
  display: "swap",
});

const displayFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const defaultTitle = "SOSIAL: Digital Marketing, Ads & Video Production Agency in India";
const defaultDescription =
  "SOSIAL is a digital marketing agency in India for social media management, Google and Meta Ads, personal branding, websites, video and podcast production.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: "%s · SOSIAL",
  },
  description: defaultDescription,
  applicationName: "SOSIAL",
  keywords: [
    "digital marketing agency India",
    "social media management",
    "social media marketing agency",
    "pay per click advertising",
    "Google Ads agency",
    "Meta Ads agency",
    "personal branding agency",
    "website design and development",
    "Next.js website development",
    "video production company",
    "video editing services",
    "podcast production",
    "Reels and Shorts production",
    "marketing research and analytics",
  ],
  authors: [{ name: "SOSIAL", url: siteUrl }],
  creator: "SOSIAL",
  publisher: "SOSIAL",
  category: "Marketing",
  formatDetection: { telephone: true, email: true, address: false },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "SOSIAL",
    title: defaultTitle,
    description: defaultDescription,
    locale: "en_IN",
    // Share image comes from app/opengraph-image.tsx (and the page-specific ones).
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
  },
  icons: {
    icon: [
      { url: "/assets/brand/sosial-app-icon.png", type: "image/png", sizes: "512x512" },
      { url: "/favicon.ico", type: "image/x-icon", sizes: "any" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  // Google Search Console ownership tag. Set GOOGLE_SITE_VERIFICATION in Vercel
  // to the code from Search Console (HTML tag method).
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
};

/** Google Analytics 4 measurement ID (G-XXXXXXX), set in Vercel. */
const gaId = process.env.NEXT_PUBLIC_GA_ID;

export const viewport: Viewport = {
  themeColor: "#14141C",
  colorScheme: "light",
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": websiteId,
  name: "SOSIAL",
  alternateName: "Sosial Solutions",
  url: siteUrl,
  inLanguage: "en-IN",
  publisher: { "@id": organizationId },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": organizationId,
  name: "SOSIAL",
  alternateName: "Sosial Solutions",
  description: brand.shortDescription,
  url: siteUrl,
  email: brand.email,
  telephone: brand.phoneLabel,
  slogan: brand.tagline,
  logo: `${siteUrl}/assets/brand/sosial-app-icon.png`,
  image: `${siteUrl}/assets/brand/og.png`,
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
  },
  areaServed: "India",
  sameAs: socialProfiles.map((profile) => profile.href).filter((href) => href.startsWith("http") && !href.includes("wa.me")),
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: brand.phoneHref,
    email: brand.email,
    areaServed: "IN",
    availableLanguage: ["English"],
  },
  knowsAbout: [
    "Social media management",
    "Podcast production",
    "Reels and short-form video",
    "Social media marketing",
    "Pay per click advertising",
    "Performance marketing",
    "Personal branding",
    "Website development",
    "Google Ads",
    "Meta Ads",
    "Video production and editing",
    "Marketing research and analytics",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${bodyFont.variable} ${displayFont.variable} ${railFont.variable}`}
      data-scroll-behavior="smooth"
    >
      <body className="grain min-h-screen bg-paper text-ink antialiased">
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[100] -translate-y-24 bg-night px-4 py-3 text-sm text-paper transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>

        <SplashIntro />
        <SmoothScroll />

        <div id="site-content">
          <Header />
          <main id="main-content" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <FooterCta />
          <Footer />
        </div>

        <SiteCursor />
        <RevealController />
        <SectionRail />

        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(jsonLd)} />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(websiteJsonLd)} />
      </body>
      {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
    </html>
  );
}
