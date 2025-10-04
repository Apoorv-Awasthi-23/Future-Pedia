import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI ToolHub - Discover & Master the Best AI Tools",
  description: "Explore, compare, and learn how to use the best AI tools to supercharge your productivity and creativity. Join 350,000+ AI adopters today.",
  keywords: ["AI tools", "artificial intelligence", "productivity", "AI directory", "machine learning"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
