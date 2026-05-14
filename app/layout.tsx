import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "NETRUN FIBERNET | Ultra-Fast Premium Internet",
  description: "Experience the future of connectivity with NETRUN FIBERNET. Ultra-fast speeds, low latency, and premium reliability.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${outfit.variable} antialiased selection:bg-blue-500/30`}>
        {children}
      </body>
    </html>
  );
}
