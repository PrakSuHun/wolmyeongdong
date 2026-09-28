"use client";

import Link from "next/link";
import { useUser, displayNameOf } from "@/lib/useUser";
import { useLocale } from "@/lib/i18n/client";
import type { Messages } from "@/lib/i18n/config";

const BG =
  "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=2000&q=80";

const messages: Messages<{
  titleMember: (name: string) => string;
  titleGuest: string;
  descMember: string;
  descGuest: string;
  ctaMember: string;
  ctaGuest: string;
}> = {
  ko: {
    titleMember: (name) => `${name}님, 구독자 전용 체험이 준비되어 있어요`,
    titleGuest: "구독자 전용 체험, 지금 시작하세요",
    descMember: "지금 바로 구독자 전용 체험과 진행 중인 행사를 만나보세요.",
    descGuest: "구독자만 누릴 수 있는 특별 체험과 프로그램 소식을 가장 먼저 받아보실 수 있습니다.",
    ctaMember: "체험 둘러보기",
    ctaGuest: "무료 구독하기",
  },
  en: {
    titleMember: (name) => `${name}, your subscriber-only experiences are ready`,
    titleGuest: "Start your subscriber-only experiences today",
    descMember: "Discover subscriber-only experiences and events happening right now.",
    descGuest: "Be the first to hear about special experiences and programs reserved for subscribers.",
    ctaMember: "Explore experiences",
    ctaGuest: "Subscribe for free",
  },
  zh: {
    titleMember: (name) => `${name}，订阅者专享体验已为你准备好`,
    titleGuest: "订阅者专享体验，现在就开始",
    descMember: "马上来看看订阅者专享体验和正在进行的活动吧。",
    descGuest: "抢先获取仅限订阅者的特别体验与活动资讯。",
    ctaMember: "浏览体验",
    ctaGuest: "免费订阅",
  },
};

/** 페이지 하단 공통 배너 — 비로그인은 가입 유도, 로그인 회원은 체험 안내. */
export function JoinCTA() {
  const { user, ready } = useUser();
  const loggedIn = ready && !!user;
  const locale = useLocale();
  const t = messages[locale];

  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${BG})` }}
      />
      <div className="absolute inset-0 bg-black/65" />
      <div className="container-x relative text-center">
        {/* 한국어는 모바일 한 줄 유지, 영어·중국어는 길어서 줄바꿈 허용 */}
        <h2
          className={`mx-auto max-w-2xl text-xl text-white sm:text-5xl ${
            locale === "ko" ? "whitespace-nowrap sm:whitespace-normal" : "text-balance"
          }`}
        >
          {loggedIn ? t.titleMember(displayNameOf(user, locale)) : t.titleGuest}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-white/85">
          {loggedIn ? t.descMember : t.descGuest}
        </p>
        <Link
          href={loggedIn ? "/explore" : "/signup"}
          className="mt-9 inline-block rounded-full bg-white px-10 py-4 font-bold text-foreground transition-colors hover:bg-white/90"
        >
          {loggedIn ? t.ctaMember : t.ctaGuest}
        </Link>
      </div>
    </section>
  );
}
