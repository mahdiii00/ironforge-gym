import type { Metadata } from "next";
import { Inter, Black_Han_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const blackHanSans = Black_Han_Sans({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-black-han-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "IronForge | Premium Urban Gym",
  description:
    "Elite training. Real results. No excuses. Join IronForge and forge your best self.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${blackHanSans.variable}`}>
      <body className="bg-iron text-white font-body">{children}</body>
    </html>
  );
}
