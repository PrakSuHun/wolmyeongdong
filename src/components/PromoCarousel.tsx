"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useUser, displayNameOf } from "@/lib/useUser";
import { useLocale } from "@/lib/i18n/client";
import type { Messages } from "@/lib/i18n/config";

type SlideMeta = {
  tone: string;
  emoji: string;
  img: string;
  status: "live" | "soon";
  /** 신청 페이지 경로 — 진행 중(live)이고 신청 가능한 행사만 가진다. */
  href?: string;
};

type SlideText = {
  badge: string;
  title: string;
  highlight: string;
  date: string;
};

const toneClass: Record<string, string> = {
  event: "bg-emerald-500",
  member: "bg-indigo-500",
  hot: "bg-rose-500",
  new: "bg-amber-500",
};

// 행사·이벤트 페이지의 상위 4개 프로그램을 순서대로 노출한다.
const slideMeta: SlideMeta[] = [
  { tone: "member", emoji: "🌿", img: "/promo-chapel.jpg", status: "live", href: "/events/templestay" },
  { tone: "new", emoji: "🔦", img: "/cave-tour.jpg", status: "soon" },
  { tone: "hot", emoji: "🍁", img: "/maple-bbq.jpg", status: "soon" },
  { tone: "event", emoji: "🌌", img: "/stargazing.jpg", status: "soon" },
];

const messages: Messages<{
  slides: SlideText[];
  live: string;
  soon: string;
  details: string;
  apply: string;
  soonNotice: string;
  prev: string;
  next: string;
  slideLabel: (n: number) => string;
  bannerTitleMember: (name: string) => string;
  bannerTitleGuest: string;
  bannerDescMember: string;
  bannerDescGuest: string;
  bannerCtaMember: string;
  bannerCtaGuest: string;
}> = {
  ko: {
    slides: [
      { badge: "상시 모집", title: "템플스테이", highlight: "일상을 벗어나 나를 알아가는 시간", date: "상시 모집 중" },
      { badge: "가을 축제", title: "동굴 탐험 체험", highlight: "신비로운 동굴 속으로 떠나는 가을 탐험", date: "2026 가을 예정" },
      { badge: "가을 축제", title: "단풍 바베큐 파티", highlight: "단풍 즐기며 군밤 먹고, 통돼지 바베큐까지", date: "10월 단풍 절정 시즌" },
      { badge: "가을 축제", title: "밤 별보기 축제", highlight: "쏟아지는 별과 별똥별, 그리고 천체망원경", date: "2026 가을밤 예정" },
    ],
    live: "진행 중",
    soon: "오픈예정",
    details: "자세히 보기",
    apply: "신청하러 가기",
    soonNotice: "🔜 오픈예정 행사입니다",
    prev: "이전",
    next: "다음",
    slideLabel: (n) => `${n}번 슬라이드`,
    bannerTitleMember: (name) => `🎉 ${name}님, 진행 중인 행사를 확인해 보세요!`,
    bannerTitleGuest: "🎁 구독하고 행사 소식 받으세요!",
    bannerDescMember: "템플스테이는 바로 신청할 수 있고, 다른 행사는 오픈 시 안내해 드려요.",
    bannerDescGuest: "구독자 전용 체험과 행사 소식을 가장 먼저 안내해 드려요.",
    bannerCtaMember: "행사·이벤트 보러가기",
    bannerCtaGuest: "로그인 / 구독하기",
  },
  en: {
    slides: [
      { badge: "Open year-round", title: "Temple Stay", highlight: "Time away to reconnect with yourself", date: "Open for sign-ups year-round" },
      { badge: "Autumn Festival", title: "Cave Exploration", highlight: "An autumn adventure into a mysterious cave", date: "Coming autumn 2026" },
      { badge: "Autumn Festival", title: "Autumn Leaves BBQ Party", highlight: "Fall foliage, roasted chestnuts & a whole-pig BBQ", date: "October, peak foliage season" },
      { badge: "Autumn Festival", title: "Stargazing Festival", highlight: "Showers of stars, shooting stars & telescopes", date: "Coming autumn nights 2026" },
    ],
    live: "Live",
    soon: "Coming soon",
    details: "Learn more",
    apply: "Apply now",
    soonNotice: "🔜 Opening soon",
    prev: "Previous",
    next: "Next",
    slideLabel: (n) => `Slide ${n}`,
    bannerTitleMember: (name) => `🎉 ${name}, check out what's happening now!`,
    bannerTitleGuest: "🎁 Subscribe for event news!",
    bannerDescMember: "Temple Stay is open for sign-ups now — we'll let you know when other events open.",
    bannerDescGuest: "Be the first to hear about subscriber-only experiences and events.",
    bannerCtaMember: "See events",
    bannerCtaGuest: "Log in / Subscribe",
  },
  zh: {
    slides: [
      { badge: "常年招募", title: "寺院寄宿", highlight: "暂别日常，认识自我的时光", date: "常年招募中" },
      { badge: "秋季庆典", title: "洞穴探险体验", highlight: "走进神秘洞穴的秋日探险", date: "预计2026年秋季" },
      { badge: "秋季庆典", title: "红叶烧烤派对", highlight: "赏红叶、吃烤栗子，还有烤全猪", date: "10月红叶最佳观赏期" },
      { badge: "秋季庆典", title: "夜间观星庆典", highlight: "漫天繁星与流星，还有天文望远镜", date: "预计2026年秋夜" },
    ],
    live: "进行中",
    soon: "即将开放",
    details: "了解详情",
    apply: "立即报名",
    soonNotice: "🔜 活动即将开放",
    prev: "上一张",
    next: "下一张",
    slideLabel: (n) => `第${n}张`,
    bannerTitleMember: (name) => `🎉 ${name}，快来看看正在进行的活动吧！`,
    bannerTitleGuest: "🎁 订阅即可获取活动资讯！",
    bannerDescMember: "寺院寄宿现已开放报名，其他活动开放时我们会第一时间通知你。",
    bannerDescGuest: "抢先获取订阅者专享体验与活动资讯。",
    bannerCtaMember: "查看活动",
    bannerCtaGuest: "登录 / 订阅",
  },
};

export function PromoCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const { user, ready } = useUser();
  const loggedIn = ready && !!user;
  const locale = useLocale();
  const t = messages[locale];
  const slides = slideMeta.map((m, i) => ({ ...m, ...t.slides[i] }));
  const n = slides.length;
  const touchX = useRef<number | null>(null);

  const go = (i: number) => setActive(((i % n) + n) % n);

  const onTouchStart = (e: React.TouchEvent) => {
    setPaused(true);
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (dx > 40) go(active - 1);
    else if (dx < -40) go(active + 1);
    touchX.current = null;
  };

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setActive((a) => (a + 1) % n), 5000);
    return () => clearInterval(t);
  }, [paused, n]);

  return (
    <div>
      <div
        className="relative overflow-hidden rounded-3xl"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* 슬라이드 트랙 */}
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {slides.map((s) => (
            <div key={s.img} className="relative h-[320px] w-full shrink-0 sm:h-[440px]">
              <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${s.img})` }} />
              <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-black/10" />

              <div className="absolute inset-0 flex items-center">
                <div className="px-6 sm:px-14">
                  <div className="flex items-center gap-2">
                    {s.status === "live" ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-white">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                        {t.live}
                      </span>
                    ) : (
                      <span className="rounded-full bg-white/20 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-white ring-1 ring-white/40 backdrop-blur-sm">
                        {t.soon}
                      </span>
                    )}
                    <span className={`rounded-full px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-white ${toneClass[s.tone]}`}>
                      {s.badge}
                    </span>
                  </div>

                  <h3 className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-white/85 min-[376px]:text-base sm:mt-4 sm:gap-3 sm:text-4xl sm:font-normal sm:text-white">
                    <span>{s.emoji}</span>
                    {s.title}
                  </h3>
                  <p className="mt-1 text-lg font-extrabold leading-tight text-white min-[376px]:mt-1.5 min-[376px]:text-2xl sm:mt-2 sm:text-5xl">
                    {s.highlight}
                  </p>
                  <p className="mt-2.5 text-[0.7rem] font-bold text-white/80 min-[376px]:mt-3 min-[376px]:text-xs sm:mt-4 sm:text-sm">📅 {s.date}</p>

                  {!loggedIn ? (
                    // 비로그인 — 가입 유도
                    <Link
                      href="/signup"
                      className="mt-5 min-[376px]:mt-7 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold text-foreground transition-colors hover:bg-white/90"
                    >
                      {t.details} <span aria-hidden>→</span>
                    </Link>
                  ) : s.href ? (
                    // 로그인 + 신청 가능(진행 중) 행사 → 신청 페이지로
                    <Link
                      href={s.href}
                      className="mt-5 min-[376px]:mt-7 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold text-foreground transition-colors hover:bg-white/90"
                    >
                      {t.apply} <span aria-hidden>→</span>
                    </Link>
                  ) : (
                    // 로그인 + 오픈예정 행사 → 이동 없이 안내만
                    <span className="mt-5 min-[376px]:mt-7 inline-flex items-center gap-2 rounded-full bg-white/15 px-7 py-3 text-sm font-bold text-white ring-1 ring-white/30 backdrop-blur-sm">
                      {t.soonNotice}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 화살표 (모바일에선 숨김 — 텍스트 가림 방지, 점/자동전환으로 이동) */}
        <button
          onClick={() => go(active - 1)}
          aria-label={t.prev}
          className="absolute left-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm transition-colors hover:bg-black/50 sm:flex"
        >
          ‹
        </button>
        <button
          onClick={() => go(active + 1)}
          aria-label={t.next}
          className="absolute right-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm transition-colors hover:bg-black/50 sm:flex"
        >
          ›
        </button>

        {/* 인디케이터 + 카운터 */}
        <div className="absolute bottom-5 right-6 flex items-center gap-3">
          <div className="flex gap-1.5">
            {slides.map((s, i) => (
              <button
                key={s.img}
                onClick={() => go(i)}
                aria-label={t.slideLabel(i + 1)}
                className={`h-1.5 rounded-full transition-all ${
                  i === active ? "w-6 bg-white" : "w-1.5 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
          <span className="rounded-full bg-black/40 px-2.5 py-0.5 text-xs font-bold text-white backdrop-blur-sm">
            {active + 1} / {n}
          </span>
        </div>
      </div>

      {/* 띠배너 — 비로그인은 가입 유도, 로그인 회원은 행사 안내 */}
      <div className="mt-4 flex flex-col items-center justify-between gap-4 rounded-2xl border border-border bg-surface px-7 py-5 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="text-lg font-extrabold text-foreground">
            {loggedIn ? t.bannerTitleMember(displayNameOf(user, locale)) : t.bannerTitleGuest}
          </p>
          <p className="mt-0.5 text-sm text-muted">
            {loggedIn ? t.bannerDescMember : t.bannerDescGuest}
          </p>
        </div>
        <Link
          href={loggedIn ? "/events" : "/signup"}
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-7 py-3 text-sm font-bold text-on-dark transition-colors hover:bg-accent-strong"
        >
          {loggedIn ? t.bannerCtaMember : t.bannerCtaGuest} <span aria-hidden>→</span>
        </Link>
      </div>
    </div>
  );
}
