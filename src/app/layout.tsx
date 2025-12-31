import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

// Primary font - clean, modern sans-serif
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Display font - distinctive headings
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PhysicAI Therapy | AI-Guided Sports Recovery",
  description: "Personalized injury assessment and return-to-sport recovery plans powered by AI. Educational guidance for athletes.",
  keywords: ["physical therapy", "sports recovery", "injury assessment", "rehab", "AI"],
  authors: [{ name: "PhysicAI" }],
  openGraph: {
    title: "PhysicAI Therapy | AI-Guided Sports Recovery",
    description: "Personalized injury assessment and return-to-sport recovery plans powered by AI.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#10b981",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}
