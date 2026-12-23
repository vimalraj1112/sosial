import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * Branded link-preview card (1200x630) shown when a page is shared on
 * WhatsApp, LinkedIn, Facebook, X, Slack and similar apps.
 */

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const cwd = process.cwd();
const loadFonts = Promise.all([
  readFile(join(cwd, "src/og/jakarta-800.ttf")),
  readFile(join(cwd, "src/og/jakarta-600.ttf")),
  readFile(join(cwd, "src/og/inter-500.ttf")),
]);

async function dataUrl(publicPath: string, mime: string) {
  const file = await readFile(join(cwd, "public", publicPath));
  return `data:${mime};base64,${file.toString("base64")}`;
}

type OgCardProps = {
  /** Small purple line above the title, e.g. the section or category. */
  kicker: string;
  title: string;
  description?: string;
  /** Photo from /public shown on the right. */
  photo: string;
};

export async function ogCard({ kicker, title, description, photo }: OgCardProps) {
  const [jakarta800, jakarta600, inter500] = await loadFonts;
  const [logo, picture] = await Promise.all([
    dataUrl("/assets/brand/sosial-logo-reversed.png", "image/png"),
    dataUrl(photo, "image/jpeg"),
  ]);

  const titleSize = title.length > 64 ? 44 : title.length > 40 ? 50 : 58;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#14141C",
          position: "relative",
          fontFamily: "Inter",
        }}
      >
        {/* Photo on the right, fading into the dark panel. */}
        <div style={{ position: "absolute", top: 0, right: 0, width: 520, height: 630, display: "flex" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={picture} alt="" width={520} height={630} style={{ objectFit: "cover", width: 520, height: 630 }} />
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: 520,
              height: 630,
              display: "flex",
              backgroundImage:
                "linear-gradient(90deg, rgba(20,20,28,1) 0%, rgba(20,20,28,0.6) 30%, rgba(20,20,28,0.08) 70%, rgba(20,20,28,0) 100%)",
            }}
          />
        </div>

        {/* Soft violet glow behind the text. */}
        <div
          style={{
            position: "absolute",
            top: -220,
            left: -160,
            width: 620,
            height: 620,
            borderRadius: 620,
            display: "flex",
            backgroundImage: "radial-gradient(circle, rgba(130,33,252,0.32) 0%, rgba(130,33,252,0) 70%)",
          }}
        />

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 680,
            height: "100%",
            padding: "60px 0 56px 72px",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} alt="SOSIAL" width={186} height={62} />

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                color: "#B58CFD",
                fontFamily: "Jakarta",
                fontWeight: 600,
                fontSize: 20,
                letterSpacing: 3,
                textTransform: "uppercase",
              }}
            >
              <div style={{ width: 10, height: 10, borderRadius: 10, background: "#8221FC", marginRight: 14, display: "flex" }} />
              {kicker}
            </div>
            <div
              style={{
                marginTop: 22,
                color: "#FFFFFF",
                fontFamily: "Jakarta",
                fontWeight: 800,
                fontSize: titleSize,
                lineHeight: 1.08,
                letterSpacing: -1.6,
                display: "flex",
                maxWidth: 590,
              }}
            >
              {title}
            </div>
            {description ? (
              <div
                style={{
                  marginTop: 22,
                  color: "rgba(246,245,249,0.68)",
                  fontSize: 24,
                  lineHeight: 1.4,
                  display: "flex",
                  maxWidth: 540,
                }}
              >
                {description}
              </div>
            ) : null}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                display: "flex",
                padding: "12px 24px",
                borderRadius: 999,
                background: "#8221FC",
                color: "#FFFFFF",
                fontFamily: "Jakarta",
                fontWeight: 600,
                fontSize: 20,
              }}
            >
              Start a conversation
            </div>
            <div style={{ display: "flex", color: "rgba(246,245,249,0.75)", fontSize: 21 }}>www.sosial.solutions</div>
          </div>
        </div>

        {/* Brand accent line along the bottom. */}
        <div
          style={{
            position: "absolute",
            left: 0,
            bottom: 0,
            width: "100%",
            height: 8,
            display: "flex",
            backgroundImage: "linear-gradient(90deg, #8221FC 0%, #B58CFD 100%)",
          }}
        />
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Jakarta", data: jakarta800, weight: 800, style: "normal" },
        { name: "Jakarta", data: jakarta600, weight: 600, style: "normal" },
        { name: "Inter", data: inter500, weight: 500, style: "normal" },
      ],
    },
  );
}

/** Keeps long descriptions to a tidy preview length. */
export function clip(text: string, max = 120) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}
