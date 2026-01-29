import type { Metadata } from "next";
import { Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: {
    default: "Resonect AI | Outcome as a Service",
    template: "%s | Resonect AI",
  },
  description:
    "AI-led interventions for large, non-tech-first businesses. Focused, fast, and measurable AI solutions.",
  keywords: [
    "AI Consultancy",
    "Enterprise AI",
    "Operational Efficiency",
    "AI Transformation",
    "Outcome as a Service",
    "Bangalore AI",
  ],
  authors: [{ name: "Resonect AI" }],
  creator: "Resonect AI",
  publisher: "Resonect AI",
  metadataBase: new URL("https://resonect.ai"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://resonect.ai",
    title: "Resonect AI | Outcome as a Service",
    description:
      "AI-led interventions for large, non-tech-first businesses. Focused, fast, and measurable AI solutions.",
    siteName: "Resonect AI",
  },
  twitter: {
    card: "summary_large_image",
    title: "Resonect AI | Outcome as a Service",
    description:
      "AI-led interventions for large, non-tech-first businesses. Focused, fast, and measurable AI solutions.",
    creator: "@resonect_ai",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${spaceMono.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased bg-background text-foreground tracking-tight">
        {children}
      </body>
    </html>
  );
}
