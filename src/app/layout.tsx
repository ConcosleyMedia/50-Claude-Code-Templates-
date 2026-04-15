import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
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
  title: "MVP Blueprint Factory — 50 Ready-to-Build App Kits",
  description:
    "Complete build kits for 50 subscription apps. Research, PRDs, tech designs, and AI-ready agent docs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#0a0a0a] text-white">
        <nav className="border-b border-white/10 bg-[#0a0a0a]/80 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-xs font-bold">
                M
              </div>
              <span className="font-semibold text-sm tracking-tight">
                MVP Blueprints
              </span>
            </Link>
            <div className="flex items-center gap-6">
              <Link
                href="/"
                className="text-sm text-white/50 hover:text-white transition-colors"
              >
                Browse
              </Link>
              <Link
                href="/guide"
                className="text-sm font-semibold bg-yellow-400 text-black px-3.5 py-1.5 rounded-full hover:bg-yellow-300 transition-colors"
              >
                Setup Guide
              </Link>
            </div>
          </div>
        </nav>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-white/5 py-8 text-center text-xs text-white/25">
          MVP Blueprint Factory
        </footer>
      </body>
    </html>
  );
}
