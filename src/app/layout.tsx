import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ind Decor Ltd | Premium Lighting Collections",
  description: "Discover beautiful, high-quality decorative lighting for your home. Shop modern chandeliers, table lamps, and elegant sconces locally.",
  keywords: "home decor, decorative lighting, modern lighting, chandeliers, local light shop",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${outfit.variable} antialiased bg-[#0a0a0a] text-gray-100 selection:bg-amber-500/30 font-inter`}
      >
        {children}
      </body>
    </html>
  );
}
