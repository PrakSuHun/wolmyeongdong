import { BusFront, Clock, Flame, Gift, MountainSnow, Snowflake, Wallet } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { WinterProgramApplyForm } from "@/components/WinterProgramApplyForm";
import { WinterApplyBar } from "@/components/WinterApplyBar";
import { getLocale } from "@/lib/i18n/server";
import type { Messages } from "@/lib/i18n/config";

// 상단 훅킹 영상 (세로 9:16) — 원본 HEVC를 브라우저 호환 H.264 720p로 변환해 둠
const VIDEO = "/winter-program.mp4";
const POSTER = "/winter-program-poster.jpg";

// 프로그램 4종 아이콘 (순서 = messages.program 순서)
const PROGRAM_ICONS = [MountainSnow, Snowflake, Gift, Flame];
// 일정 티켓 행 아이콘 (순서 = messages.ticketRows 순서)
const TICKET_ICONS = [Clock, BusFront, Wallet];

const messages: Messages<{
  metaTitle: string;
  metaDescription: string;
  coverAlt: string;
  eyebrow: string;
  title: [string, string];
  intro: string;
  programTitle: string;
  program: { title: string; desc: string }[];
  ticketYear: string;
  ticketDate: string;
  ticketDay: string;
  ticketRows: [string, string][];
  applyCta: string;
  formTitle: string;
}> = {
  ko: {
    metaTitle: "겨울 동화 여행 — 네이처 스테이",
    metaDescription: "새하얀 설경 속 눈썰매·얼음썰매와 따뜻한 겨울 간식. 2027년 1월 30일(토), 네이처스테이 겨울 프로그램.",
    coverAlt: "눈 덮인 네이처 스테이의 겨울",
    eyebrow: "Winter Program 2027",
    title: ["네이처스테이와 함께하는", "겨울 동화 여행"],
    intro: "새하얀 설경 속에서 동심으로 돌아갈 수 있는 특별한 겨울 프로그램을 준비했습니다.",
    programTitle: "이렇게 놀아요",
    program: [
      { title: "눈썰매", desc: "하얀 언덕을 신나게 미끄러지기" },
      { title: "전통 얼음썰매", desc: "꽁꽁 언 호수 위를 씽씽" },
      { title: "웰컴키트", desc: "참가자 전원에게 드리는 선물" },
      { title: "겨울 간식", desc: "군밤·군고구마·마시멜로" },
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
    metaDescription: "Snow sledding, ice sledding and warm winter snacks in a snowy landscape. Saturday, January 30, 2027 at Nature Stay.",
    coverAlt: "Nature Stay covered in winter snow",
    eyebrow: "Winter Program 2027",
    title: ["A Winter Fairytale Trip", "with Nature Stay"],
    intro: "We've prepared a special winter program where you can feel like a kid again in a snow-white landscape.",
    programTitle: "What we'll do",
    program: [
      { title: "Snow sledding", desc: "Slide down snowy white hills" },
      { title: "Ice sledding", desc: "Traditional sleds on the frozen lake" },
      { title: "Welcome kit", desc: "A gift for every participant" },
      { title: "Winter snacks", desc: "Chestnuts · sweet potatoes · marshmallows" },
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
    metaDescription: "在白雪皑皑的风景中体验雪橇、冰橇和温暖的冬季小吃。2027年1月30日（周六），Nature Stay 冬季项目。",
    coverAlt: "白雪覆盖的 Nature Stay 冬景",
    eyebrow: "Winter Program 2027",
    title: ["与 Nature Stay 一起的", "冬日童话之旅"],
    intro: "我们准备了特别的冬季项目，让你在白雪皑皑的风景中重拾童心。",
    programTitle: "活动内容",
    program: [
      { title: "雪橇", desc: "在白雪山坡上尽情滑行" },
      { title: "传统冰橇", desc: "在冰冻的湖面上飞驰" },
      { title: "欢迎礼包", desc: "每位参加者都有礼物" },
      { title: "冬季小吃", desc: "烤栗子 · 烤红薯 · 棉花糖" },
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
    <>
      {/* 상단 훅킹 영상 — 모바일은 화면 꽉 차게, 데스크톱은 가운데 세로 카드 */}
      <section className="bg-black pt-20 sm:bg-surface sm:pt-28 sm:pb-14">
        <div className="mx-auto w-full sm:max-w-sm sm:overflow-hidden sm:rounded-3xl sm:shadow-xl sm:shadow-black/10">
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
            className="block aspect-[9/16] max-h-[calc(100svh-5rem)] w-full bg-black object-cover sm:max-h-none"
          />
        </div>
      </section>

      {/* 행사 소개 + 프로그램 + 일정 — 모바일 한 화면에 들어오도록 압축 */}
      <section className="pt-8 sm:pt-14">
        <div className="container-x max-w-md">
          <div className="text-center">
            <p className="eyebrow">{t.eyebrow}</p>
            <h1 className="mt-2 text-[1.7rem] leading-tight text-foreground sm:text-4xl">
              {t.title[0]}
              <br />
              <span className="text-sky-600">{t.title[1]}</span>
            </h1>
            <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-muted">{t.intro}</p>
          </div>

          {/* 프로그램 — 아이콘 + 제목 한 줄짜리 2×2 */}
          <h2 className="mt-7 text-base font-extrabold text-foreground">{t.programTitle}</h2>
          <ul className="mt-2.5 grid grid-cols-2 gap-2">
            {t.program.map((item, i) => {
              const Icon = PROGRAM_ICONS[i];
              return (
                <li
                  key={item.title}
                  className="flex items-center gap-2.5 rounded-2xl bg-sky-50 px-3 py-2.5 ring-1 ring-sky-100"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-sky-600 ring-1 ring-sky-100">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={2.2} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-extrabold leading-tight text-neutral-900">{item.title}</span>
                    <span className="mt-0.5 block text-[11px] leading-tight text-neutral-500">{item.desc}</span>
                  </span>
                </li>
              );
            })}
          </ul>

          {/* 일정 — 가로형 티켓 (왼쪽 날짜 | 오른쪽 집합·출발·참가비) */}
          <div className="relative mt-3 flex overflow-hidden rounded-2xl bg-neutral-950 text-white shadow-lg shadow-black/15">
            <div className="flex w-[6.5rem] shrink-0 flex-col items-center justify-center py-4">
              <p className="text-[11px] font-bold tracking-[0.2em] text-sky-300">{t.ticketYear}</p>
              <p className="mt-0.5 text-4xl font-extrabold leading-none tracking-tight">{t.ticketDate}</p>
              <p className="mt-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-bold text-white/90">{t.ticketDay}</p>
            </div>

            {/* 티켓 절취선 */}
            <div className="relative">
              <span aria-hidden className="absolute -top-2.5 -left-2.5 h-5 w-5 rounded-full bg-background" />
              <span aria-hidden className="block h-full border-l-2 border-dashed border-white/15" />
              <span aria-hidden className="absolute -bottom-2.5 -left-2.5 h-5 w-5 rounded-full bg-background" />
            </div>

            <dl className="flex min-w-0 flex-1 flex-col justify-center gap-2 py-4 pr-4 pl-4">
              {t.ticketRows.map(([k, v], i) => {
                const Icon = TICKET_ICONS[i];
                return (
                  <div key={k} className="flex items-center gap-2">
                    <Icon className="h-3.5 w-3.5 shrink-0 text-sky-300" />
                    <dt className="w-10 shrink-0 text-xs text-white/50">{k}</dt>
                    <dd className="min-w-0 text-sm font-bold leading-tight">{v}</dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </section>

      {/* 신청 폼 */}
      <section id="apply" className="scroll-mt-20 pt-12 pb-28 sm:pt-16 sm:pb-24">
        <div className="container-x max-w-md">
          <h2 className="text-3xl text-foreground">{t.formTitle}</h2>
          <div className="mt-6">
            <WinterProgramApplyForm email={user?.email} />
          </div>
        </div>
      </section>

      <WinterApplyBar label={t.applyCta} />
    </>
  );
}
