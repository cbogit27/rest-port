import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Nav";
import Footer from "@/components/Footer";
import { ViewTransitions } from 'next-view-transitions';
import ScrollToTopButton from "@/components/ScrollToTopButton";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    template: '%s - Eats & Drinks - Premium Dining Experience',
    default: 'Eats & Drinks - Premium Dining Experience'
  },
  description: "Experience exceptional cuisine and cocktails in an immersive atmosphere",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html lang="en" className="scroll-smooth">
        <body className={`${cormorant.variable} antialiased scroll-hide`}>
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
          <ScrollToTopButton/>
        </body>
      </html>
    </ViewTransitions>
  );
}