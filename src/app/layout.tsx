import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LocaleProvider } from "@/lib/i18n/client";
import { getLocale } from "@/lib/i18n/server";
import { htmlLang, type Messages } from "@/lib/i18n/config";

const meta: Messages<Metadata> = {
  ko: {
    title: "네이처 스테이 — 자연 속에서 만나는 새로운 나",
    description:
      "네이처 스테이에서 펼쳐지는 아름다운 자연과 다양한 콘텐츠. 지금 회원이 되어 특별한 경험을 시작하세요.",
  },
  en: {
    title: "Nature Stay — Discover a new you in nature.",
    description:
      "Experience beautiful nature and a variety of activities at Nature Stay. Become a member today and start something special.",
  },
  zh: {
    title: "Nature Stay — 在自然中遇见全新的自己。",
    description:
      "在 Nature Stay 感受美丽自然与丰富多彩的体验。立即成为会员，开启特别的旅程。",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return meta[await getLocale()];
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  return (
    <html lang={htmlLang[locale]} className="h-full antialiased">
      <head>
        {/* 나눔스퀘어(NanumSquare) 웹폰트 */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/moonspam/NanumSquare/nanumsquare.css"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <LocaleProvider locale={locale}>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}
