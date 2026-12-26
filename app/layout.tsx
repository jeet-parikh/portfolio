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

// Runs before paint: plays the entrance once per
// session, and not for links straight to a section (?intro forces it).
const boot = `(()=>{const d=document.documentElement.dataset;try{const seen=sessionStorage.getItem("jp-intro");const force=new URLSearchParams(location.search).has("intro");if((!force&&(seen||location.hash))||matchMedia("(prefers-reduced-motion: reduce)").matches)d.intro="skip";if(location.pathname===${JSON.stringify(publicSrc("/"))})sessionStorage.setItem("jp-intro","1")}catch{}})()`;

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
