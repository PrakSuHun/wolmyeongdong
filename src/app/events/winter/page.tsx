import { createClient } from "@/lib/supabase/server";
import { WinterProgramApplyForm } from "@/components/WinterProgramApplyForm";
import { getLocale } from "@/lib/i18n/server";
import type { Messages } from "@/lib/i18n/config";

// 상단 훅킹 영상 (세로 9:16) — 원본 HEVC를 브라우저 호환 H.264 720p로 변환해 둠
const VIDEO = "/winter-program.mp4";
const POSTER = "/winter-program-poster.jpg";

const messages: Messages<{
  metaTitle: string;
  metaDescription: string;
  coverAlt: string;
  title: string;
  intro: string[];
  programTitle: string;
  program: string[];
  info: [string, string][];
  outro: string;
  applyCta: string;
  formTitle: string;
}> = {
  ko: {
    metaTitle: "겨울 동화 여행 — 네이처 스테이",
    metaDescription: "새하얀 설경 속 눈썰매·얼음썰매와 따뜻한 겨울 간식. 2027년 1월 30일(토), 네이처스테이 겨울 프로그램.",
    coverAlt: "눈 덮인 네이처 스테이의 겨울",
    title: "❄️ 네이처스테이와 함께하는 겨울 동화 여행 ⛄",
    intro: [
      "안녕하세요! 네이처스테이입니다. 🌿",
      "이번 겨울에는 새하얀 설경 속에서 동심으로 돌아갈 수 있는 특별한 겨울 프로그램을 준비했습니다. ❄️",
    ],
    programTitle: "☃️ 겨울 프로그램 안내",
    program: [
      "🛷 신나는 눈썰매 타기",
      "🧊 얼음 위에서 즐기는 전통 얼음썰매 타기",
      "🎁 특별한 웰컴키트 제공",
      "🔥 군밤·군고구마·마시멜로 등 겨울 간식 제공",
    ],
    info: [
      ["📅 일시", "2027년 1월 30일(토)"],
      ["🚩 집합", "오후 1시"],
      ["🚍 출발", "유성온천역 1번 출구"],
      ["💰 참가비", "15,000원"],
    ],
    outro:
      "하얀 설경 속에서 신나는 겨울 놀이도 즐기고, 따뜻한 간식도 나누며 새로운 추억을 쌓아보세요! 🤍 올겨울, 네이처스테이에서 만나요! ⛄",
    applyCta: "📝 참가 신청하기",
    formTitle: "📝 참가 신청서",
  },
  en: {
    metaTitle: "A Winter Fairytale Trip — Nature Stay",
    metaDescription: "Snow sledding, ice sledding and warm winter snacks in a snowy landscape. Saturday, January 30, 2027 at Nature Stay.",
    coverAlt: "Nature Stay covered in winter snow",
    title: "❄️ A Winter Fairytale Trip with Nature Stay ⛄",
    intro: [
      "Hello from Nature Stay! 🌿",
      "This winter, we've prepared a special program where you can feel like a kid again in a snow-white landscape. ❄️",
    ],
    programTitle: "☃️ Winter Program",
    program: [
      "🛷 Exciting snow sledding",
      "🧊 Traditional ice sledding on the frozen lake",
      "🎁 A special welcome kit",
      "🔥 Winter snacks — roasted chestnuts, sweet potatoes, marshmallows and more",
    ],
    info: [
      ["📅 Date", "Saturday, January 30, 2027"],
      ["🚩 Meet", "1:00 PM"],
      ["🚍 Departure", "Yuseong Spa Station, Exit 1"],
      ["💰 Fee", "15,000 KRW"],
    ],
    outro:
      "Enjoy fun winter games in the snow, share warm snacks and make new memories! 🤍 See you at Nature Stay this winter! ⛄",
    applyCta: "📝 Apply Now",
    formTitle: "📝 Application Form",
  },
  zh: {
    metaTitle: "冬日童话之旅 — Nature Stay",
    metaDescription: "在白雪皑皑的风景中体验雪橇、冰橇和温暖的冬季小吃。2027年1月30日（周六），Nature Stay 冬季项目。",
    coverAlt: "白雪覆盖的 Nature Stay 冬景",
    title: "❄️ 与 Nature Stay 一起的冬日童话之旅 ⛄",
    intro: [
      "你好！这里是 Nature Stay。🌿",
      "这个冬天，我们准备了特别的冬季项目，让你在白雪皑皑的风景中重拾童心。❄️",
    ],
    programTitle: "☃️ 冬季项目介绍",
    program: [
      "🛷 畅玩雪橇",
      "🧊 在冰面上体验传统冰橇",
      "🎁 赠送特别欢迎礼包",
      "🔥 提供烤栗子、烤红薯、棉花糖等冬季小吃",
    ],
    info: [
      ["📅 时间", "2027年1月30日（周六）"],
      ["🚩 集合", "下午 1 点"],
      ["🚍 出发", "儒城温泉站 1 号出口"],
      ["💰 参加费", "15,000 韩元"],
    ],
    outro: "在白雪中尽情玩耍，分享温暖的小吃，留下新的回忆吧！🤍 今年冬天，Nature Stay 见！⛄",
    applyCta: "📝 立即报名",
    formTitle: "📝 报名表",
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
      {/* 상단 훅킹 영상 */}
      <section className="bg-surface pt-28 pb-10 sm:pt-32 sm:pb-14">
        <div className="container-x">
          <div className="mx-auto max-w-sm overflow-hidden rounded-3xl bg-black shadow-xl shadow-black/10">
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
              className="aspect-[9/16] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 행사 소개 */}
      <section className="pt-14 sm:pt-20">
        <div className="container-x max-w-3xl">
          <h1 className="text-center text-3xl leading-snug text-foreground sm:text-4xl">{t.title}</h1>
          <div className="mt-8 space-y-3 text-center leading-relaxed text-muted">
            {t.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-border bg-surface p-7 sm:p-9">
            <p className="text-lg font-extrabold text-foreground">{t.programTitle}</p>
            <ul className="mt-4 space-y-2.5">
              {t.program.map((item) => (
                <li key={item} className="leading-relaxed text-foreground">
                  {item}
                </li>
              ))}
            </ul>

            <dl className="mt-6 grid gap-3 rounded-2xl border border-border bg-background p-5 sm:grid-cols-2">
              {t.info.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-sm font-bold text-muted">{k}</dt>
                  <dd className="mt-0.5 font-bold text-foreground">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <p className="mt-8 text-center leading-relaxed text-muted">{t.outro}</p>

          <div className="mt-8 text-center">
            <a
              href="#apply"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3.5 font-bold text-on-dark transition-colors hover:bg-accent-strong"
            >
              {t.applyCta}
            </a>
          </div>
        </div>
      </section>

      {/* 신청 폼 */}
      <section id="apply" className="scroll-mt-24 py-14 sm:py-20">
        <div className="container-x max-w-3xl">
          <p className="eyebrow mb-3">Apply</p>
          <h2 className="text-2xl text-foreground sm:text-3xl">{t.formTitle}</h2>
          <div className="mt-6">
            <WinterProgramApplyForm email={user?.email} />
          </div>
        </div>
      </section>
    </>
  );
}
