import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/sidebar/Sidebar";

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
      <body className="relative min-h-full bg-[#06060a] text-white">
        <div className="flex min-h-screen">
          {/* Desktop / Tablet Sidebar */}
          <Sidebar />

          {/* Main Content Area */}
          <main className="relative z-10 flex-1 px-4 py-6 pb-24 md:px-8 md:py-8 md:pb-8">
            {children}
          </main>
        </div>

        {/* Mobile Bottom Navigation */}
        <Sidebar isMobile />
      </body>
    </html>
  );
}
