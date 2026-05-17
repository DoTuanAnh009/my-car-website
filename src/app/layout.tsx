import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Carhub Premium Marketplace",
    default: "Carhub | Find Your Dream Luxury Car",
  },
  description:
    "Discover your dream luxury vehicle at Carhub. Buy, sell, and schedule instant test drives with premium certified auto dealers.",
  metadataBase: new URL("https://carhub-luxury.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Carhub | Find Your Dream Luxury Car",
    description: "Discover your dream luxury vehicle at Carhub. Buy, sell, and schedule instant test drives.",
    url: "https://carhub-luxury.vercel.app",
    siteName: "Carhub Premium Marketplace",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Carhub | Find Your Dream Luxury Car",
    description: "Discover your dream luxury vehicle at Carhub. Buy, sell, and schedule instant test drives.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
