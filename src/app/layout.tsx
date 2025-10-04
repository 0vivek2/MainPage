import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Travio Landing Page",
  description: "Explore mountains, beaches, cities, and adventures",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="overflow-hidden">{children}</body>
    </html>
  );
}