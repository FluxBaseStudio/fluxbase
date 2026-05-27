import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import CookieBanner from "@/components/CookieBanner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FLUXBASE // CYFROWE SYSTEMY",
  description: "Minimalistyczno-brutalistyczne studio deweloperskie",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased overflow-x-hidden`}
    >
      <body className="min-h-full w-full max-w-full flex flex-col bg-fluxBg text-fluxText font-sans overflow-x-hidden">
        <CartProvider>
          <Navbar />
          <CartDrawer />

          <main className="flex-grow w-full max-w-full overflow-x-hidden">
            {children}
          </main>

          <CookieBanner />
        </CartProvider>
      </body>
    </html>
  );
}