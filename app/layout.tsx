import type { Metadata } from "next";
import { Noto_Sans_JP, Noto_Serif_JP } from "next/font/google";
import "./globals.css";

const notoSans = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-noto-sans-jp",
  display: "swap",
});

const notoSerif = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  variable: "--font-noto-serif-jp",
  display: "swap",
});

export const metadata: Metadata = {
  title: "こころの声 | あなたに寄り添う、オンライン悩み相談サービス",
  description:
    "ひとりで抱え込まなくて大丈夫。経験豊富な相談員が、あなたの「つらい」「困った」にそっと寄り添います。完全匿名・初回無料のオンライン悩み相談「こころの声」。",
  openGraph: {
    title: "こころの声 | オンライン悩み相談",
    description:
      "話すことで、心が軽くなる。あなたの気持ちに寄り添うオンライン相談サービス。",
    type: "website",
    locale: "ja_JP",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className={`${notoSans.variable} ${notoSerif.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
