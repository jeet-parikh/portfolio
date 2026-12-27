import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Spline_Sans_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { publicSrc } from "@/lib/base-path";
import { palette, paletteCss } from "@/lib/palette";
import "./kit.css";

const display = Big_Shoulders({
  subsets: ["latin"],
  weight: "900",
  variable: "--font-display",
  adjustFontFallback: false,
});
const mono = Spline_Sans_Mono({
  subsets: ["latin"],
  variable: "--font-note",
});

const title = "Jeet Parikh";
const description =
  "Jeet Parikh studies engineering at Yale, leads the Yale Computer Society, and likes building things with people.";
const share = {
  url: publicSrc("/home/share.jpg"),
  width: 1200,
  height: 630,
  alt: "Hi, I’m Jeet Parikh",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://jeet-parikh.github.io"),
  title,
  description,
  keywords: [
    "Jeet Parikh",
    "Yale",
    "EECS",
    "Software Engineer",
    "Yale Computer Society",
    "PlantVision",
    "Kare",
    "ymeets",
    "DeepDoc",
  ],
  authors: [{ name: "Jeet Parikh" }],
  creator: "Jeet Parikh",
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_US",
    siteName: "Jeet Parikh",
    images: [share],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [share],
    creator: "@jeetparikh",
  },
  icons: {
    icon: [{ url: publicSrc("/icon.svg"), type: "image/svg+xml" }],
    shortcut: publicSrc("/icon.svg"),
    apple: publicSrc("/apple-icon.png"),
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: palette.page,
};

// Runs before paint. The entrance plays on every load of the site, but not
// when moving around inside it (?intro forces it).
const boot = `(()=>{const d=document.documentElement.dataset;try{const n=performance.getEntriesByType("navigation")[0]?.type;const inside=n==="back_forward"||(n!=="reload"&&document.referrer.startsWith(location.origin+${JSON.stringify(publicSrc("/"))}));const force=new URLSearchParams(location.search).has("intro");if((inside&&!force)||matchMedia("(prefers-reduced-motion: reduce)").matches)d.intro="skip"}catch{}})()`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${mono.variable}`}
    >
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: static, from our own palette file */}
        <style dangerouslySetInnerHTML={{ __html: paletteCss }} />
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: static, must run before paint */}
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
