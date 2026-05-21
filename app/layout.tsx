import type { Metadata } from "next";
import { Inter } from "next/font/google";
import BackgroundEffects from "@/components/BackgroundEffects";
import Navbar from "@/components/Navbar";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "PipelineAI | AI-Powered Pipeline Growth for IT Firms",
    template: "%s | PipelineAI",
  },
  description:
    "PipelineAI helps IT companies consistently book qualified sales meetings using intelligent outbound automation, predictive targeting, and personalized AI-driven outreach.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">
        <BackgroundEffects />
        <Navbar />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
