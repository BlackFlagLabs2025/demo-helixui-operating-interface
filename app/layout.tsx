import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LeftDock } from "@/components/layout/LeftDock";
import { TopBar } from "@/components/layout/TopBar";
import { RightHub } from "@/components/layout/RightHub";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Helix Protocol UI - Cyber Operating Interface",
  description: "Next-gen AI-assisted control, system monitoring, and cyber operations interface",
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
        {/* Scanning line effect */}
        <div className="scanning-line" />

        {/* Main layout */}
        <div className="flex h-screen w-screen overflow-hidden">
          {/* Left navigation dock */}
          <LeftDock />

          {/* Main content area */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Top system bar */}
            <TopBar />

            {/* Page content */}
            <div className="flex-1 flex overflow-hidden">
              <main className="flex-1 overflow-auto grid-bg p-6 relative z-10">
                {children}
              </main>

              {/* Right action hub */}
              <RightHub />
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
