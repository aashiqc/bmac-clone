import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Buy Me a Coffee",
  description:
    "Buy Me a Coffee is the best way for creators and artists to accept support and membership from their fans.",
  icons: {
    icon: "/seo/favicon.ico",
  },
  openGraph: {
    title: "Buy Me a Coffee",
    images: ["/seo/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="bg-floral-white text-dark min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
