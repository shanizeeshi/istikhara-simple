import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Istikhara Simple",
  description: "A respectful mobile-first guide for Istikhara prayer and Quran-based reflection.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
