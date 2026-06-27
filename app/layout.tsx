import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "glyphforge — Image to Text Art API",
  description: "Convert images to ASCII, Braille, Unicode block art, and more. Paid API with x402 micropayments on Base.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#0a0a0a] text-white antialiased">{children}</body>
    </html>
  );
}
