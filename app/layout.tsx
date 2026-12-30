import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import type { ReactNode } from "react";
import { DEFAULTS, PREFERENCES_SCRIPT } from "@/lib/preferences-script";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ilgiz Satkynov — Web Designer & Developer",
  description:
    "The portfolio of Ilgiz Satkynov, web designer and developer, built as a working macOS desktop. Browse projects, process and pricing.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0d1530",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The inline script edits these attributes before React hydrates.
    <html
      lang="en"
      data-wallpaper={DEFAULTS.wallpaper}
      className={`${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full font-sans">
        <script dangerouslySetInnerHTML={{ __html: PREFERENCES_SCRIPT }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
