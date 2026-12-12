import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WAHB 57 | منصة وهب",
  description: "منصة وهب الرقمية — مساحة موحدة للخدمات والمجتمع والذكاء الاصطناعي.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}