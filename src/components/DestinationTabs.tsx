"use client";

import { useState } from "react";
import { useLocale } from "@/lib/i18n/client";
import type { Messages } from "@/lib/i18n/config";

type Card = { img: string; name: string; area: string; meta: string };
type CardText = Omit<Card, "img">;

// 탭 키(언어 무관) → 카드 이미지
const tabKeys = ["spots", "stay", "activities"] as const;
type TabKey = (typeof tabKeys)[number];

const imgs: Record<TabKey, string[]> = {
  spots: ["/water-main.jpg", "/symbol-pine.jpg", "/waterplay.jpg", "/garden.jpg"],
  stay: [
    "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=700&q=80",
  ],
  activities: ["/yoga.jpg", "/stargazing.jpg", "/forest.jpg", "/maple.jpg"],
};

const messages: Messages<{
  info: string;
  tabs: Record<TabKey, string>;
  cards: Record<TabKey, CardText[]>;
}> = {
  ko: {
    info: "안내",
    tabs: { spots: "명소", stay: "숙박", activities: "체험" },
    cards: {
      spots: [
        { name: "월명호", area: "네이처 스테이 동편", meta: "산책 1시간" },
        { name: "상징솔", area: "네이처 스테이 상징", meta: "포토존" },
        { name: "폭포", area: "네이처 스테이 서편", meta: "여름 추천" },
        { name: "꽃동산", area: "중앙 정원", meta: "포토존" },
      ],
      stay: [
        { name: "숲속 한옥동", area: "남편 숙소", meta: "4인실" },
        { name: "전망 게스트룸", area: "본관", meta: "2인실" },
        { name: "일출 전망동", area: "동편 언덕", meta: "커플룸" },
        { name: "단체 세미나관", area: "대강당 옆", meta: "단체" },
      ],
      activities: [
        { name: "자연 명상", area: "야외 데크", meta: "매일 06:00" },
        { name: "별빛 관찰", area: "별빛 광장", meta: "맑은 밤" },
        { name: "숲길 트레킹", area: "치유의 숲", meta: "주말" },
        { name: "사진 워크숍", area: "곳곳", meta: "월 1회" },
      ],
    },
  },
  en: {
    info: "Info",
    tabs: { spots: "Sights", stay: "Stay", activities: "Activities" },
    cards: {
      spots: [
        { name: "Wolmyeong Lake", area: "East side", meta: "1-hr walk" },
        { name: "Symbol Pine", area: "Our landmark", meta: "Photo spot" },
        { name: "Waterfall", area: "West side", meta: "Best in summer" },
        { name: "Flower Hill", area: "Central garden", meta: "Photo spot" },
      ],
      stay: [
        { name: "Forest Hanok", area: "South lodge", meta: "Sleeps 4" },
        { name: "View Guest Room", area: "Main building", meta: "Sleeps 2" },
        { name: "Sunrise Lodge", area: "East hill", meta: "Couples" },
        { name: "Seminar Hall", area: "By the main hall", meta: "Groups" },
      ],
      activities: [
        { name: "Nature Meditation", area: "Outdoor deck", meta: "Daily 06:00" },
        { name: "Stargazing", area: "Starlight Plaza", meta: "Clear nights" },
        { name: "Forest Trekking", area: "Healing Forest", meta: "Weekends" },
        { name: "Photo Workshop", area: "All around", meta: "Monthly" },
      ],
    },
  },
  zh: {
    info: "信息",
    tabs: { spots: "景点", stay: "住宿", activities: "体验" },
    cards: {
      spots: [
        { name: "月明湖", area: "园区东侧", meta: "散步1小时" },
        { name: "象征松", area: "Nature Stay 标志", meta: "拍照点" },
        { name: "瀑布", area: "园区西侧", meta: "夏季推荐" },
        { name: "花丘", area: "中央庭园", meta: "拍照点" },
      ],
      stay: [
        { name: "林间韩屋", area: "南侧住所", meta: "4人间" },
        { name: "景观客房", area: "主楼", meta: "2人间" },
        { name: "日出观景楼", area: "东侧山丘", meta: "情侣房" },
        { name: "团体研讨馆", area: "大礼堂旁", meta: "团体" },
      ],
      activities: [
        { name: "自然冥想", area: "户外平台", meta: "每天 06:00" },
        { name: "观星", area: "星光广场", meta: "晴朗夜晚" },
        { name: "森林徒步", area: "疗愈之林", meta: "周末" },
        { name: "摄影工作坊", area: "园区各处", meta: "每月1次" },
      ],
    },
  },
};

export function DestinationTabs() {
  const [active, setActive] = useState<TabKey>(tabKeys[0]);
  const t = messages[useLocale()];
  const cards: Card[] = t.cards[active].map((c, i) => ({ ...c, img: imgs[active][i] }));

  return (
    <div>
      {/* 탭 */}
      <div className="mx-auto mb-12 flex w-fit gap-1 rounded-full border border-border bg-surface p-1.5">
        {tabKeys.map((k) => (
          <button
            key={k}
            onClick={() => setActive(k)}
            className={`rounded-full px-6 py-2 text-sm font-semibold transition-colors ${
              active === k
                ? "bg-accent text-on-dark"
                : "text-muted hover:text-foreground"
            }`}
          >
            {t.tabs[k]}
          </button>
        ))}
      </div>

      {/* 카드 그리드 (세로형) */}
      <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
        {cards.map((c) => (
          <div
            key={c.name}
            className="group relative aspect-[3/4] overflow-hidden rounded-2xl"
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url(${c.img})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
            <div className="absolute bottom-0 flex w-full items-end justify-between gap-2 p-5">
              <div className="min-w-0">
                <h3 className="truncate text-lg text-white">{c.name}</h3>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-white/70">
                  <span aria-hidden>📍</span>
                  {c.area}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <div className="text-[0.65rem] uppercase tracking-wider text-white/55">
                  {t.info}
                </div>
                <div className="text-sm font-bold text-white">{c.meta}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
