"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useUser } from "@/lib/useUser";
import { useLocale } from "@/lib/i18n/client";
import type { Messages } from "@/lib/i18n/config";

/** QR 입장 시 뜨는 가을·겨울 축제 라인업 팝업.
 *  '동굴 탐험 체험'부터 여러 축제를 순회 노출하고, 구독 시 카페 쿠폰을 안내한다.
 *  비회원은 구독(가입)으로, 회원은 행사 페이지로 유도. */
const HIDE_KEY = "wmd_promo_festival_2026"; // "다시 보지 않기" (영구)
const SEEN_KEY = "wmd_promo_festival_seen"; // 이번 방문에 이미 봄 (세션)

// 순회 노출할 축제 라인업 (이미지 순서 = 문구 순서)
const SLIDE_SRCS = [
  "/cave-tour.jpg",
  "/maple-bbq.jpg",
  "/stargazing.jpg",
  "/snow.jpg",
  "/symbol-pine.jpg",
];

type SlideText = { badge: string; title: string; tagline: string };

const messages: Messages<{
  slides: SlideText[];
  dialogLabel: string;
  close: string;
  header: string;
  slideLabel: (n: number) => string;
  couponPre: string;
  couponBold: string;
  couponPost: string;
  ctaMember: string;
  ctaGuest: string;
  hideForever: string;
}> = {
  ko: {
    slides: [
      { badge: "가을 축제", title: "동굴 탐험 체험", tagline: "신비로운 동굴 속으로 떠나는 가을 탐험" },
      { badge: "가을 축제", title: "단풍 바베큐 파티", tagline: "대둔산 단풍 명소에서 군밤 · 통돼지 바베큐" },
      { badge: "가을 축제", title: "밤 별보기 축제", tagline: "쏟아지는 별과 별똥별, 천체망원경까지" },
      { badge: "겨울 축제", title: "얼음썰매 캠핑", tagline: "얼음썰매 · 눈썰매 · 군고구마 잔치, 무료로 마음껏" },
      { badge: "문화 축제", title: "돌 · 나무 축제 & 음악회", tagline: "계속 열리는 다채로운 문화 축제" },
    ],
    dialogLabel: "가을·겨울 축제 라인업 안내",
    close: "닫기",
    header: "🍂 가을 · 겨울 축제 라인업",
    slideLabel: (n) => `${n}번 축제`,
    couponPre: "🎟 지금 구독하면 ",
    couponBold: "카페 쿠폰",
    couponPost: "을 드려요!",
    ctaMember: "행사 보러가기",
    ctaGuest: "지금 구독하고 쿠폰 받기",
    hideForever: "다시 보지 않기",
  },
  en: {
    slides: [
      { badge: "Autumn Festival", title: "Cave Exploration", tagline: "An autumn adventure deep into a mysterious cave" },
      { badge: "Autumn Festival", title: "Autumn Leaves BBQ Party", tagline: "Roasted chestnuts & whole-pig BBQ amid Mount Daedun's famous foliage" },
      { badge: "Autumn Festival", title: "Stargazing Festival", tagline: "Showers of stars, shooting stars, and telescopes too" },
      { badge: "Winter Festival", title: "Ice Sledding Camp", tagline: "Ice sleds, snow sleds & roasted sweet potatoes — all free" },
      { badge: "Culture Festival", title: "Stone & Wood Festival & Concert", tagline: "A lively lineup of cultural festivals, all year long" },
    ],
    dialogLabel: "Autumn & Winter festival lineup",
    close: "Close",
    header: "🍂 Autumn · Winter Festival Lineup",
    slideLabel: (n) => `Festival ${n}`,
    couponPre: "🎟 Subscribe now and get a ",
    couponBold: "café coupon",
    couponPost: "!",
    ctaMember: "See events",
    ctaGuest: "Subscribe & get your coupon",
    hideForever: "Don't show again",
  },
  zh: {
    slides: [
      { badge: "秋季庆典", title: "洞穴探险体验", tagline: "走进神秘洞穴的秋日探险" },
      { badge: "秋季庆典", title: "红叶烧烤派对", tagline: "在大芚山红叶胜地享用烤栗子与烤全猪" },
      { badge: "秋季庆典", title: "夜间观星庆典", tagline: "漫天繁星与流星，还有天文望远镜" },
      { badge: "冬季庆典", title: "冰橇露营", tagline: "冰橇 · 雪橇 · 烤红薯派对，免费尽情畅玩" },
      { badge: "文化庆典", title: "石·木庆典 & 音乐会", tagline: "持续上演的多彩文化庆典" },
    ],
    dialogLabel: "秋冬庆典活动一览",
    close: "关闭",
    header: "🍂 秋 · 冬庆典活动一览",
    slideLabel: (n) => `第${n}个庆典`,
    couponPre: "🎟 现在订阅，即送",
    couponBold: "咖啡优惠券",
    couponPost: "！",
    ctaMember: "查看活动",
    ctaGuest: "立即订阅领取优惠券",
    hideForever: "不再显示",
  },
};
const SLIDE_MS = 3000;

export function EventPopup() {
  const { user, ready } = useUser();
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);
  const t = messages[useLocale()];
  const SLIDES = SLIDE_SRCS.map((src, i) => ({ src, ...t.slides[i] }));

  // 일정 시간마다 축제를 번갈아 노출
  useEffect(() => {
    if (!open) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % SLIDE_SRCS.length), SLIDE_MS);
    return () => clearInterval(t);
  }, [open]);

  useEffect(() => {
    try {
      if (localStorage.getItem(HIDE_KEY) === "hidden") return;
      if (sessionStorage.getItem(SEEN_KEY)) return;
    } catch {
      // 스토리지 접근 불가 시에도 팝업은 노출
    }
    const t = setTimeout(() => setOpen(true), 600);
    return () => clearTimeout(t);
  }, []);

  // 열려 있는 동안 배경 스크롤 잠금 + ESC 닫기
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function markSeen() {
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {}
  }

  function close() {
    markSeen();
    setOpen(false);
  }

  function hideForever() {
    try {
      localStorage.setItem(HIDE_KEY, "hidden");
    } catch {}
    setOpen(false);
  }

  if (!open) return null;

  const loggedIn = ready && !!user;
  const href = loggedIn ? "/events" : "/signup";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t.dialogLabel}
    >
      {/* 배경 */}
      <button
        aria-label={t.close}
        onClick={close}
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
      />

      {/* 카드 */}
      <div className="animate-pop-in relative w-full max-w-[22rem] overflow-hidden rounded-[1.5rem] bg-white shadow-2xl shadow-black/50 ring-1 ring-white/30">
        {/* 닫기 X */}
        <button
          onClick={close}
          aria-label={t.close}
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/35 text-lg text-white backdrop-blur-sm transition-transform hover:scale-110 hover:bg-black/55"
        >
          ✕
        </button>

        {/* 상단 라벨 */}
        <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 px-5 py-2.5 text-center">
          <p className="text-sm font-extrabold text-white">{t.header}</p>
        </div>

        {/* 축제 이미지 슬라이드 (클릭 시 바로 이동) */}
        <Link href={href} onClick={markSeen} className="block">
          <div className="relative aspect-[4/5] max-h-[52vh] w-full overflow-hidden">
            {SLIDES.map((s, i) => (
              <div
                key={s.src}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  i === idx ? "opacity-100" : "opacity-0"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.src} alt={s.title} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/5" />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-orange-700">
                  {s.badge}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5 text-left">
                  <h3 className="text-2xl font-extrabold text-white drop-shadow-lg">{s.title}</h3>
                  <p className="mt-1.5 text-sm font-medium text-white/90 drop-shadow">{s.tagline}</p>
                </div>
              </div>
            ))}

            {/* 인디케이터 */}
            <div className="absolute bottom-3 right-4 z-10 flex gap-1.5">
              {SLIDES.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  aria-label={t.slideLabel(i + 1)}
                  onClick={(e) => {
                    e.preventDefault();
                    setIdx(i);
                  }}
                  className={`h-2 rounded-full transition-all ${
                    i === idx ? "w-5 bg-white" : "w-2 bg-white/50 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
          </div>
        </Link>

        {/* 하단 액션바 — 구독 + 카페 쿠폰 유도 */}
        <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 p-4">
          <p className="mb-2.5 text-center text-sm font-bold text-white">
            {t.couponPre}<b>{t.couponBold}</b>{t.couponPost}
          </p>
          <Link
            href={href}
            onClick={markSeen}
            className="animate-shine relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-white py-3.5 text-base font-extrabold text-orange-600 shadow-lg shadow-black/20 transition-transform hover:scale-[1.03] active:scale-95"
          >
            {loggedIn ? t.ctaMember : t.ctaGuest}
            <span aria-hidden className="text-lg">🍂</span>
          </Link>
          <button
            onClick={hideForever}
            className="mt-2.5 w-full text-center text-xs font-medium text-white/80 transition-colors hover:text-white"
          >
            {t.hideForever}
          </button>
        </div>
      </div>
    </div>
  );
}
