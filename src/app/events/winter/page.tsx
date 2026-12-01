import {
  BusFront,
  Clock,
  Flame,
  Gift,
  Snowflake,
  Sparkles,
  TreePine,
  Wallet,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { WinterProgramApplyForm } from "@/components/WinterProgramApplyForm";
import { WinterApplyBar } from "@/components/WinterApplyBar";
import { getLocale } from "@/lib/i18n/server";
import type { Messages } from "@/lib/i18n/config";

// 상단 훅킹 영상 (세로 9:16) — 원본 HEVC를 브라우저 호환 H.264 720p로 변환해 둠
const VIDEO = "/winter-program.mp4";
const POSTER = "/winter-program-poster.jpg";

// 프로그램 4종 일러스트(포스터와 같은 그림체, GPT 생성) + 라벨 아이콘 (순서 = messages.program 순서)
const PROGRAM_IMAGES = [
  "/winter-sled.jpg",
  "/winter-icesled.jpg",
  "/winter-kit.jpg",
  "/winter-snack.jpg",
];
const PROGRAM_ICONS = [Sparkles, Snowflake, Gift, Flame];
// 일정 티켓 행 아이콘 (순서 = messages.ticketRows 순서)
const TICKET_ICONS = [Clock, BusFront, Wallet];

const messages: Messages<{
  metaTitle: string;
  metaDescription: string;
  coverAlt: string;
  eyebrow: string;
  title: [string, string];
  ribbon: string;
  program: { title: string; alt: string }[];
  ticketYear: string;
  ticketDate: string;
  ticketDay: string;
  ticketRows: [string, string][];
  applyCta: string;
  formTitle: string;
}> = {
  ko: {
    metaTitle: "겨울 동화 여행 — 네이처 스테이",
    metaDescription:
      "새하얀 설경 속 눈썰매·얼음썰매와 따뜻한 겨울 간식. 2027년 1월 30일(토), 네이처스테이 겨울 프로그램.",
    coverAlt: "눈 덮인 네이처 스테이의 겨울",
    eyebrow: "2027 Winter",
    title: ["네이처스테이", "겨울 프로그램"],
    ribbon: "설경과 함께하는 겨울추억 쌓기",
    program: [
      { title: "썰매타기", alt: "눈 덮인 언덕에서 썰매를 타는 토끼" },
      {
        title: "얼음썰매타기",
        alt: "얼음 호수 위에서 전통 얼음썰매를 타는 펭귄",
      },
      { title: "웰컴키트 제공", alt: "파우치·머그컵·담요로 구성된 웰컴키트" },
      { title: "겨울 간식 제공", alt: "군밤·군고구마·마시멜로·코코아" },
    ],
    ticketYear: "2027",
    ticketDate: "1.30",
    ticketDay: "토요일",
    ticketRows: [
      ["집합", "오후 1시"],
      ["출발", "유성온천역 1번 출구"],
      ["참가비", "15,000원"],
    ],
    applyCta: "참가 신청하기",
    formTitle: "참가 신청서",
  },
  en: {
    metaTitle: "A Winter Fairytale Trip — Nature Stay",
    metaDescription:
      "Snow sledding, ice sledding and warm winter snacks in a snowy landscape. Saturday, January 30, 2027 at Nature Stay.",
    coverAlt: "Nature Stay covered in winter snow",
    eyebrow: "2027 Winter",
    title: ["Nature Stay", "Winter Program"],
    ribbon: "Make winter memories in the snow",
    program: [
      { title: "Snow sledding", alt: "A bunny sledding down a snowy hill" },
      {
        title: "Ice sledding",
        alt: "A penguin on a traditional ice sled on a frozen lake",
      },
      {
        title: "Welcome kit",
        alt: "Welcome kit with a pouch, mug and blanket",
      },
      {
        title: "Winter snacks",
        alt: "Roasted chestnuts, sweet potato, marshmallows and cocoa",
      },
    ],
    ticketYear: "2027",
    ticketDate: "1.30",
    ticketDay: "Saturday",
    ticketRows: [
      ["Meet", "1:00 PM"],
      ["Departure", "Yuseong Spa Station, Exit 1"],
      ["Fee", "15,000 KRW"],
    ],
    applyCta: "Apply Now",
    formTitle: "Application Form",
  },
  zh: {
    metaTitle: "冬日童话之旅 — Nature Stay",
    metaDescription:
      "在白雪皑皑的风景中体验雪橇、冰橇和温暖的冬季小吃。2027年1月30日（周六），Nature Stay 冬季项目。",
    coverAlt: "白雪覆盖的 Nature Stay 冬景",
    eyebrow: "2027 Winter",
    title: ["Nature Stay", "冬季项目"],
    ribbon: "在雪景中留下冬日回忆",
    program: [
      { title: "雪橇", alt: "在雪坡上滑雪橇的小兔子" },
      { title: "冰橇", alt: "在冰湖上坐传统冰橇的企鹅" },
      { title: "欢迎礼包", alt: "布袋、马克杯和毛毯组成的欢迎礼包" },
      { title: "冬季小吃", alt: "烤栗子、烤红薯、棉花糖和热可可" },
    ],
    ticketYear: "2027",
    ticketDate: "1.30",
    ticketDay: "周六",
    ticketRows: [
      ["集合", "下午 1 点"],
      ["出发", "儒城温泉站 1 号出口"],
      ["参加费", "15,000 韩元"],
    ],
    applyCta: "立即报名",
    formTitle: "报名表",
  },
};

export async function generateMetadata() {
  const t = messages[await getLocale()];
  return { title: t.metaTitle, description: t.metaDescription };
}

export default async function WinterProgramApplyPage() {
  // 비로그인도 신청 가능 — 로그인 회원이면 이메일을 함께 남겨 연결
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const t = messages[await getLocale()];

  return (
    // 모바일: 영상 → 안내 → 신청서 세로 흐름.
    // PC(lg↑): 첫 화면 = 왼쪽 영상 | 오른쪽 안내(제목·그림 4개 한 줄·일정·신청 버튼), 높이 맞춤. 그 아래 신청서 단독 카드.
    <div className="lg:bg-gradient-to-b lg:from-[#e4e5f7] lg:via-[#f1edf7] lg:to-background">
      <div className="lg:mx-auto lg:grid lg:min-h-[100svh] lg:max-w-6xl lg:grid-cols-[auto_minmax(0,1fr)] lg:items-center lg:gap-14 lg:px-8 lg:pt-28 lg:pb-14">
        {/* 상단 훅킹 영상 — 모바일은 화면 꽉 차게, 태블릿은 가운데 세로 카드, PC는 왼쪽 */}
        <section className="bg-black pt-20 sm:bg-surface sm:pt-28 sm:pb-14 lg:bg-transparent lg:pt-0 lg:pb-0">
          <div className="mx-auto w-full sm:max-w-sm sm:overflow-hidden sm:rounded-3xl sm:shadow-xl sm:shadow-black/10 lg:w-auto lg:max-w-none lg:shadow-2xl lg:shadow-[#6b6aa8]/25">
            <video
              src={VIDEO}
              poster={POSTER}
              aria-label={t.coverAlt}
              autoPlay
              muted
              loop
              playsInline
              controls
              preload="metadata"
              className="block aspect-[9/16] max-h-[calc(100svh-5rem)] w-full bg-black object-cover sm:max-h-none lg:h-[min(640px,calc(100svh-11rem))] lg:w-auto"
            />
          </div>
        </section>

        {/* 프로그램 안내 — 카톡 포스터와 같은 톤(파스텔 설경 + 초록·갈색 타이틀 + 크림 라벨), 모바일 한 화면 */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#e4e5f7] via-[#f1edf7] to-background pt-8 pb-4 sm:pt-14 lg:overflow-visible lg:bg-none lg:pt-0 lg:pb-0">
          <Snowflake
            aria-hidden
            className="absolute left-4 top-6 h-7 w-7 text-white lg:hidden"
            strokeWidth={1.5}
          />
          <Snowflake
            aria-hidden
            className="absolute right-6 top-20 h-5 w-5 text-white lg:hidden"
            strokeWidth={1.5}
          />
          <Snowflake
            aria-hidden
            className="absolute right-14 top-4 h-3.5 w-3.5 text-white/80 lg:hidden"
            strokeWidth={1.5}
          />

          {/* .container-x가 max-width를 덮어쓰므로 폭 제한은 안쪽 div에서 건다 */}
          <div className="container-x relative lg:px-0">
            <div className="mx-auto max-w-md lg:max-w-none">
              <div className="text-center lg:text-left">
                <p className="text-xs font-extrabold tracking-[0.2em] text-[#2f6b35] lg:text-sm">
                  {t.eyebrow.toUpperCase()}
                </p>
                <h1 className="mt-1.5 text-[2.1rem] font-black leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
                  <span className="text-[#2f6b35]">{t.title[0]}</span>
                  <br />
                  <span className="text-[#6e3b1e]">{t.title[1]}</span>
                </h1>
                <p className="mx-auto mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#f6e9d4] px-4 py-1.5 text-sm font-bold text-[#6e3b1e] shadow-sm shadow-[#6e3b1e]/10 lg:mt-4 lg:text-base">
                  <TreePine aria-hidden className="h-4 w-4 text-[#2f6b35]" />
                  {t.ribbon}
                  <TreePine aria-hidden className="h-4 w-4 text-[#2f6b35]" />
                </p>
              </div>

              {/* 프로그램 — 모바일 2×2, PC 한 줄 4개 */}
              <ul className="mt-6 grid grid-cols-2 gap-2.5 lg:mt-8 lg:grid-cols-4 lg:gap-3">
                {t.program.map((item, i) => {
                  const Icon = PROGRAM_ICONS[i];
                  return (
                    <li
                      key={item.title}
                      className="relative overflow-hidden rounded-3xl bg-white shadow-md shadow-[#6b6aa8]/10 ring-4 ring-white"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={PROGRAM_IMAGES[i]}
                        alt={item.alt}
                        loading="lazy"
                        className="aspect-square w-full object-cover"
                      />
                      <span className="absolute inset-x-2 bottom-2 flex items-center justify-center gap-1 rounded-full bg-[#fbf3e6]/95 px-2 py-1.5 text-[13px] font-extrabold text-[#6e3b1e] shadow-sm backdrop-blur-sm">
                        <Icon
                          aria-hidden
                          className="h-3.5 w-3.5 shrink-0"
                          strokeWidth={2.4}
                        />
                        {item.title}
                      </span>
                    </li>
                  );
                })}
              </ul>

              {/* 일정 — 크림색 가로형 티켓 (왼쪽 날짜 | 오른쪽 집합·출발·참가비, PC는 가로 한 줄) */}
              <div className="relative mt-3 flex overflow-hidden rounded-3xl bg-[#fbf3e6] text-[#5a3119] shadow-md shadow-[#6e3b1e]/10 ring-1 ring-[#efdcc0] lg:mt-4">
                <div className="flex w-[6.5rem] shrink-0 flex-col items-center justify-center py-4 lg:w-32">
                  <p className="text-[11px] font-extrabold tracking-[0.2em] text-[#2f6b35]">
                    {t.ticketYear}
                  </p>
                  <p className="mt-0.5 text-4xl font-black leading-none tracking-tight text-[#2f6b35]">
                    {t.ticketDate}
                  </p>
                  <p className="mt-1.5 rounded-full bg-[#6e3b1e] px-2.5 py-0.5 text-xs font-bold text-[#fbf3e6]">
                    {t.ticketDay}
                  </p>
                </div>

                {/* 티켓 절취선 */}
                <div className="relative">
                  <span
                    aria-hidden
                    className="absolute -top-2.5 -left-2.5 h-5 w-5 rounded-full bg-[#ebe7f6]"
                  />
                  <span
                    aria-hidden
                    className="block h-full border-l-2 border-dashed border-[#e2c9a6]"
                  />
                  <span
                    aria-hidden
                    className="absolute -bottom-2.5 -left-2.5 h-5 w-5 rounded-full bg-background lg:bg-[#efebf6]"
                  />
                </div>

                <dl className="flex min-w-0 flex-1 flex-col justify-center gap-2 py-4 pr-4 pl-4 lg:flex-row lg:items-center lg:justify-around lg:gap-6 lg:px-6">
                  {t.ticketRows.map(([k, v], i) => {
                    const Icon = TICKET_ICONS[i];
                    return (
                      <div
                        key={k}
                        className="flex items-center gap-2 lg:flex-col lg:items-start lg:gap-1"
                      >
                        <dt className="flex w-[3.75rem] shrink-0 items-center gap-2 text-xs text-[#5a3119]/60 lg:w-auto">
                          <Icon className="h-3.5 w-3.5 shrink-0 text-[#2f6b35]" />
                          {k}
                        </dt>
                        <dd className="min-w-0 text-sm font-extrabold leading-tight lg:text-base">
                          {v}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </div>

              {/* PC 전용 신청 버튼 (모바일은 하단 고정 버튼) */}
              <a
                href="#apply"
                className="mt-6 hidden w-full items-center justify-center rounded-full bg-accent py-4 text-base font-bold text-on-dark shadow-lg shadow-black/15 transition-colors hover:bg-accent-strong lg:flex"
              >
                {t.applyCta}
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* 신청 폼 — PC는 가운데 단독 카드 */}
      <section
        id="apply"
        className="scroll-mt-20 pt-12 pb-28 sm:pt-16 sm:pb-24 lg:scroll-mt-24 lg:pt-4"
      >
        <div className="container-x">
          <div className="mx-auto max-w-md lg:max-w-xl lg:rounded-3xl lg:bg-background lg:p-10 lg:shadow-xl lg:shadow-[#6b6aa8]/10">
            <h2 className="text-3xl text-foreground">{t.formTitle}</h2>
            <div className="mt-6">
              <WinterProgramApplyForm email={user?.email} />
            </div>
          </div>
        </div>
      </section>

      <WinterApplyBar label={t.applyCta} />
    </div>
  );
}
