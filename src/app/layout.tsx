import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SitePulse - AI Website Audit & SEO for Small Businesses",
  description: "Paste your URL, get a free website score in 30 seconds. Plain-English AI recommendations. From $15/mo.",
  openGraph: {
    title: "SitePulse - Free Website Audit & SEO",
    description: "Paste your URL, get a free score in 30 seconds. From $15/mo.",
    type: "website",
    siteName: "SitePulse",
  },
  twitter: {
    card: "summary_large_image",
    title: "SitePulse - Free Website Audit & SEO",
    description: "Paste your URL, get a free score in 30 seconds. From $15/mo.",
  },
  keywords: ["website audit", "SEO checker", "page speed", "website score", "site monitoring", "SEO tool"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
