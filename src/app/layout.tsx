import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Outfit } from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const display = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Alex Rivers — Creative Developer & UI/UX Architect",
  description: "Crafting premium digital experiences at the intersection of high-end design, interaction, and creative software engineering. Portfolio of Alex Rivers.",
  keywords: ["Creative Developer", "UX Designer", "WebGL Developer", "Next.js Portfolio", "Awwwards Portfolio", "Stripe design", "Apple Design"],
  authors: [{ name: "Alex Rivers" }],
  creator: "Alex Rivers",
  openGraph: {
    title: "Alex Rivers — Creative Developer & UI/UX Architect",
    description: "Premium creative portfolio showcasing high-performance WebGL, Next.js, and bespoke digital craft.",
    url: "https://alexrivers.dev",
    siteName: "Alex Rivers Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alex Rivers — Creative Developer",
    description: "Premium creative portfolio website.",
    creator: "@alexrivers",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} scroll-smooth`}>
      <body className="antialiased bg-background text-primary selection:bg-accent selection:text-background min-h-screen">
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
