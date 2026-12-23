import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Clapperboard,
  Megaphone,
  MessagesSquare,
  Mic,
  MonitorSmartphone,
  Search,
  User,
} from "lucide-react";
import { brand } from "@/data/brand";
import { reveal } from "@/components/ui/Reveal";
import { LoopScroller } from "@/components/motion/LoopScroller";

const items = [
  {
    title: "Reels & Shorts",
    ask: "a Reels and Shorts project",
    icon: Clapperboard,
    photo: "/assets/images/make/reels-shorts.jpg",
  },
  {
    title: "Social Media Management",
    ask: "social media management",
    icon: MessagesSquare,
    photo: "/assets/images/make/social-media.jpg",
  },
  {
    title: "Design & Development",
    ask: "website design and development",
    icon: MonitorSmartphone,
    photo: "/assets/images/make/design-development.jpg",
  },
  {
    title: "Google Ads",
    ask: "Google Ads",
    icon: Search,
    photo: "/assets/images/make/google-ads.jpg",
  },
  {
    title: "Meta Ads",
    ask: "Meta Ads",
    icon: Megaphone,
    photo: "/assets/images/make/meta-ads.jpg",
  },
  {
    title: "Podcast Production",
    ask: "podcast production",
    icon: Mic,
    photo: "/assets/images/make/podcast.jpg",
  },
  {
    title: "Personal Branding",
    ask: "personal branding",
    icon: User,
    photo: "/assets/images/make/personal-branding.jpg",
  },
] as const;

function tileHref(ask: string) {
  return `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(
    `Hi Sosial, I’d like to discuss ${ask}.`,
  )}`;
}

function Tile({ item }: { item: (typeof items)[number] }) {
  const Icon = item.icon;
  return (
    <li className="shrink-0">
      <a
        href={tileHref(item.ask)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Ask about ${item.title} on WhatsApp`}
        className="group relative isolate flex h-[16.5rem] w-[14.5rem] flex-col overflow-hidden rounded-[1.35rem] bg-night p-5 text-white shadow-[0_20px_44px_-26px_rgba(20,20,28,0.6)] transition-transform duration-300 hover:-translate-y-1 sm:h-[18rem] sm:w-[16rem]"
      >
        <Image
          src={item.photo}
          alt=""
          fill
          sizes="(min-width: 640px) 16rem, 14.5rem"
          draggable={false}
          className="-z-20 object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/55 to-night/10"
        />

        <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-night/40 backdrop-blur-sm">
          <Icon aria-hidden="true" className="h-4 w-4" strokeWidth={1.9} />
        </span>

        <div className="relative mt-auto">
          <h3 className="font-display text-[1.35rem] font-bold leading-[1.08] tracking-[-0.025em] sm:text-[1.45rem]">
            {item.title}
          </h3>
          <span className="mt-2.5 inline-flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-white/75">
            Ask about this
            <ArrowUpRight
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={2}
            />
          </span>
        </div>
      </a>
    </li>
  );
}

export function WhatWeMake() {
  return (
    <section
      id="what-we-make"
      className="relative scroll-mt-24 overflow-hidden border-y border-ink/10 bg-paper-deep py-20 sm:py-24 lg:py-28"
    >
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p {...reveal("left")} data-rail="What we make" className="eyebrow inline-flex items-center gap-2.5 text-coral">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-coral" />
              What we make
            </p>
            <h2 {...reveal("rise")} className="display mt-5 text-[clamp(2.1rem,4.4vw,3.6rem)]">
              Things we can make <span className="serif-accent text-coral">for you.</span>
            </h2>
            <p {...reveal("up")} className="mt-5 max-w-lg text-[0.98rem] leading-relaxed text-ink/65">
              Tap any tile to start that conversation on WhatsApp, with the detail already written
              for you.
            </p>
          </div>

          <Link
            {...reveal("right")}
            href="/services"
            className="group inline-flex shrink-0 items-center gap-2 text-[0.82rem] font-semibold text-ink/65 transition-colors hover:text-coral"
          >
            See every service
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.9}
            />
          </Link>
        </div>
      </div>

      <div {...reveal("right")} className="mt-9 sm:mt-12">
        <LoopScroller
          speed={62}
          className="mask-fade-x"
          listClassName="flex shrink-0 gap-3.5 pr-3.5 sm:gap-4 sm:pr-4"
        >
          {items.map((item) => (
            <Tile key={item.title} item={item} />
          ))}
        </LoopScroller>
      </div>
    </section>
  );
}
