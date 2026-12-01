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
  programEyebrow: string;
  programTitle: string;
  program: { title: string; desc: string }[];
  ticketEyebrow: string;
  ticketYear: string;
  ticketDate: string;
  ticketDay: string;
  ticketRows: [string, string][];
  outro: string;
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
    programEyebrow: "Program",
    programTitle: "이렇게 놀아요",
    program: [
      { title: "눈썰매", desc: "하얀 언덕을 신나게 미끄러지기" },
      { title: "전통 얼음썰매", desc: "꽁꽁 언 호수 위를 씽씽" },
      { title: "웰컴키트", desc: "참가자 전원에게 드리는 선물" },
      { title: "겨울 간식", desc: "군밤·군고구마·마시멜로" },
    ],
    ticketEyebrow: "Schedule",
    ticketYear: "2027",
    ticketDate: "1.30",
    ticketDay: "토요일",
    ticketRows: [
      ["집합", "오후 1시"],
      ["출발", "유성온천역 1번 출구"],
      ["참가비", "15,000원"],
    ],
    outro: "하얀 설경 속 신나는 겨울 놀이와 따뜻한 간식, 올겨울 새로운 추억을 쌓아보세요.",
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
    programEyebrow: "Program",
    programTitle: "What we'll do",
    program: [
      { title: "Snow sledding", desc: "Slide down snowy white hills" },
      { title: "Ice sledding", desc: "Traditional sleds on the frozen lake" },
      { title: "Welcome kit", desc: "A gift for every participant" },
      { title: "Winter snacks", desc: "Chestnuts · sweet potatoes · marshmallows" },
    ],
    ticketEyebrow: "Schedule",
    ticketYear: "2027",
    ticketDate: "1.30",
    ticketDay: "Saturday",
    ticketRows: [
      ["Meet", "1:00 PM"],
      ["Departure", "Yuseong Spa Station, Exit 1"],
      ["Fee", "15,000 KRW"],
    ],
    outro: "Fun winter games in the snow and warm snacks — make new memories this winter.",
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
    programEyebrow: "Program",
    programTitle: "活动内容",
    program: [
      { title: "雪橇", desc: "在白雪山坡上尽情滑行" },
      { title: "传统冰橇", desc: "在冰冻的湖面上飞驰" },
      { title: "欢迎礼包", desc: "每位参加者都有礼物" },
      { title: "冬季小吃", desc: "烤栗子 · 烤红薯 · 棉花糖" },
    ],
    ticketEyebrow: "Schedule",
    ticketYear: "2027",
    ticketDate: "1.30",
    ticketDay: "周六",
    ticketRows: [
      ["集合", "下午 1 点"],
      ["出发", "儒城温泉站 1 号出口"],
      ["参加费", "15,000 韩元"],
    ],
    outro: "在白雪中尽情玩耍，分享温暖的小吃，今年冬天留下新的回忆吧。",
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

      {/* 행사 소개 */}
      <section className="pt-12 sm:pt-16">
        <div className="container-x max-w-md text-center">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1 className="mt-3 text-[2rem] leading-tight text-foreground sm:text-4xl">
            {t.title[0]}
            <br />
            <span className="text-sky-600">{t.title[1]}</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xs text-[15px] leading-relaxed text-muted">{t.intro}</p>
        </div>
      </section>

      {/* 프로그램 — 아이콘 타일 2×2 */}
      <section className="pt-12">
        <div className="container-x max-w-md">
          <p className="eyebrow">{t.programEyebrow}</p>
          <h2 className="mt-2 text-2xl text-foreground">{t.programTitle}</h2>
          <ul className="mt-5 grid grid-cols-2 gap-3">
            {t.program.map((item, i) => {
              const Icon = PROGRAM_ICONS[i];
              return (
                <li
                  key={item.title}
                  className="rounded-3xl bg-gradient-to-b from-sky-50 to-white p-4 ring-1 ring-sky-100"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-sky-600 shadow-sm shadow-sky-900/5 ring-1 ring-sky-100">
                    <Icon className="h-5 w-5" strokeWidth={2.2} />
                  </span>
                  <p className="mt-4 text-base font-extrabold text-neutral-900">{item.title}</p>
                  <p className="mt-1 text-[13px] leading-snug text-neutral-500">{item.desc}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 일정 — 티켓 카드 */}
      <section className="pt-10">
        <div className="container-x max-w-md">
          <p className="eyebrow">{t.ticketEyebrow}</p>
          <div className="relative mt-4 overflow-hidden rounded-3xl bg-neutral-950 text-white shadow-xl shadow-black/15">
            <div className="flex items-end justify-between px-6 pt-6 pb-5">
              <div>
                <p className="text-xs font-bold tracking-[0.2em] text-sky-300">{t.ticketYear}</p>
                <p className="mt-1 text-5xl font-extrabold leading-none tracking-tight">{t.ticketDate}</p>
              </div>
              <p className="rounded-full bg-white/10 px-3 py-1 text-sm font-bold text-white/90">{t.ticketDay}</p>
            </div>

            {/* 티켓 절취선 */}
            <div className="relative flex items-center">
              <span aria-hidden className="absolute -left-3 h-6 w-6 rounded-full bg-background" />
              <span aria-hidden className="mx-5 w-full border-t-2 border-dashed border-white/15" />
              <span aria-hidden className="absolute -right-3 h-6 w-6 rounded-full bg-background" />
            </div>

            <dl className="space-y-3.5 px-6 pt-5 pb-6">
              {t.ticketRows.map(([k, v], i) => {
                const Icon = TICKET_ICONS[i];
                return (
                  <div key={k} className="flex items-center gap-3">
                    <Icon className="h-4 w-4 shrink-0 text-sky-300" />
                    <dt className="w-14 shrink-0 text-sm text-white/50">{k}</dt>
                    <dd className="text-[15px] font-bold">{v}</dd>
                  </div>
                );
              })}
            </dl>
          </div>

          <p className="mt-8 text-center text-[15px] leading-relaxed text-muted">{t.outro}</p>
        </div>
      </section>

      {/* 신청 폼 */}
      <section id="apply" className="scroll-mt-20 pt-14 pb-28 sm:pt-16 sm:pb-24">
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
