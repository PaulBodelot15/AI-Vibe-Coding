import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Riley Brown – Vibe Code King",
  description: "All videos from Riley Brown's RileyBrown AI YouTube channel",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
