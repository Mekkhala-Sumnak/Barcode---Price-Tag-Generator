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
  title: "Barcode & Price Tag Generator | เครื่องมือสร้างบาร์โค้ดและป้ายราคาสินค้า",
  description: "สร้างและออกแบบบาร์โค้ดพร้อมป้ายราคาสินค้า ปรับแต่งขนาด สีสัน ข้อความโปรโมชั่น สั่งพิมพ์ในรูปแบบตาราง A4 หรือส่งออกเป็นรูปภาพ PNG/SVG ได้ทันที",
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
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
