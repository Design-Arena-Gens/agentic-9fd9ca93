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
  title: "Future-Ready Marketing Agency India ? Strategic Business Plan",
  description:
    "A detailed, step-by-step plan to build a unique, modern, AI-native marketing agency in India with legal setup, costs, services, tools, and go-to-market.",
  keywords: [
    "marketing agency India",
    "AI marketing",
    "regional branding",
    "influencer marketing",
    "go-to-market India",
    "MSME setup",
    "GST registration",
    "startup India",
  ],
  metadataBase: new URL("https://agentic-9fd9ca93.vercel.app"),
  openGraph: {
    title: "Future-Ready Marketing Agency India ? Strategic Business Plan",
    description:
      "Step-by-step business setup, services, tools, legal, and budgets for a modern Indian marketing agency.",
    url: "https://agentic-9fd9ca93.vercel.app",
    siteName: "Agentic Marketing Plan",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Future-Ready Marketing Agency India ? Strategic Business Plan",
    description:
      "Build a standout AI-native Indian marketing agency: concept, model, legal, costs, GTM.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
