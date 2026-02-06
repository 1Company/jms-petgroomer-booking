import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TrimBoek - Online Boeken voor Hondentrimmers",
  description: "Simpel online boekingssysteem voor hondentrimmers. Klanten boeken, jij trimt!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className="min-h-screen bg-gray-50">{children}</body>
    </html>
  );
}
