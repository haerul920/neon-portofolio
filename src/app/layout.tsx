import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/src/components/Navigation";
import { Footer } from "@/src/components/Footer";
import { FloatingElements } from "@/src/components/FloatingElements";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Haerul Algifar",
  description: "Portfolio website",
};

import { ClerkProvider } from "@clerk/nextjs";
import { ToastProvider } from "@/src/components/ToastProvider";

import VisitTracker from "@/src/components/VisitTracker";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" className="scroll-smooth dark">
        <body
          className={`${inter.className} bg-black text-white overflow-x-hidden`}
        >
          <div className="relative min-h-screen">
            <VisitTracker />
            {/* Animated Background */}
            <div className="fixed inset-0 bg-gradient-to-br from-black via-gray-900 to-black -z-10" />

            {/* Floating Elements */}
            <FloatingElements />

            {/* Content */}
            <div className="relative z-10">
              <ToastProvider>
                <Navigation />
                <main>{children}</main>
                <Footer />
              </ToastProvider>
            </div>
          </div>
        </body>
      </html>
    </ClerkProvider>
  );
}
