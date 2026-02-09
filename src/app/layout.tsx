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
  title: "Mandal-Art | 목표 달성을 위한 만다라트 계획표",
  description: "만다라트 계획표(Mandal-Art)로 목표를 세분화하고 달성하세요. 오타니 쇼헤이의 목표 달성법.",
  keywords: ["만다라트", "mandalart", "계획표", "목표설정", "오타니 쇼헤이", "자기개발"],
  authors: [{ name: "Ju Young Kim" }],
  openGraph: {
    title: "Mandal-Art | 목표 달성을 위한 만다라트 계획표",
    description: "꿈을 현실로 만드는 9x9 목표 달성 도구",
    type: "website",
    locale: "ko_KR",
    siteName: "Mandal-Art",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mandal-Art | 목표 달성을 위한 만다라트 계획표",
    description: "꿈을 현실로 만드는 9x9 목표 달성 도구",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 text-gray-900`}
      >
        {children}
      </body>
    </html>
  );
}
