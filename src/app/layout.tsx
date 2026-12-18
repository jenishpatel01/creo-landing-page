import type { Metadata, Viewport } from "next";
import { Inter_Tight, Jersey_10, JetBrains_Mono, Pixelify_Sans, Press_Start_2P } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { GetStartedProvider } from "@/components/providers/get-started";
import { CreoCursor } from "@/components/cursor/creo-cursor";
import "./globals.css";

const pixel = Press_Start_2P({ subsets: ["latin"], weight: "400", variable: "--font-press", display: "swap" });
const tag = Jersey_10({ subsets: ["latin"], weight: "400", variable: "--font-jersey", display: "swap" });
const logo = Pixelify_Sans({ subsets: ["latin"], variable: "--font-pixelify", display: "swap" });
const sans = Inter_Tight({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  title: "CREO · Make your creativity count",
  description:
    "CREO is a creator workspace for planning content, organizing creative files, managing brand collaborations and understanding what works.",
  openGraph: {
    title: "CREO · Make your creativity count",
    description: "Everything you create, plan and grow. One creative space built for the way you work.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#030303",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${pixel.variable} ${tag.variable} ${logo.variable} ${sans.variable} ${mono.variable} antialiased`}>
      <body>
        <MotionConfig reducedMotion="user">
          <SmoothScroll>
            <GetStartedProvider>
              <a href="#main" className="skip-link">
                Skip to content
              </a>
              {children}
              <CreoCursor />
            </GetStartedProvider>
          </SmoothScroll>
        </MotionConfig>
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
