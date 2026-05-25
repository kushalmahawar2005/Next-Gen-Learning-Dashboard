import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "LearnHub — Next-Gen Learning Dashboard",
  description:
    "A futuristic, highly animated student learning dashboard. Track your courses, streaks, and progress in a premium dark-mode interface.",
  keywords: ["learning", "dashboard", "education", "courses", "student"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased dark`}>
      <body className="relative min-h-full bg-[#050505] text-white">
        {children}
      </body>
    </html>
  );
}
