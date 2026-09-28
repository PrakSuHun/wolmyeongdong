import Link from "next/link";
import { PromoCarousel } from "@/components/PromoCarousel";
import { HeroCta } from "@/components/HeroCta";
import { JoinCTA } from "@/components/JoinCTA";
import { getLocale } from "@/lib/i18n/server";
import type { Messages } from "@/lib/i18n/config";

const experienceMeta = [
  { img: "/waterpark-pool.jpg", emoji: "💧", member: true },
  { img: "/cave-tour.jpg", emoji: "🔦", member: true },
  { img: "/maple-bbq.jpg", emoji: "🍁", member: true },
  { img: "/stargazing.jpg", emoji: "🌌", member: true },
  { img: "/snow.jpg?v=2", emoji: "❄️", member: true },
  { img: "/promo-chapel.jpg", emoji: "🌿", member: true },
];

type ExperienceText = { title: string; desc: string; tag: string };

const messages: Messages<{
  heroBadge: string;
  heroLine1: string;
  heroLine2: string;
  heroP1: string;
  heroP2: string;
  nowHappening: string;
  brand: string;
  signatureSub: string;
  signatureDesc: string;
  memberOnly: string;
  exploreAll: string;
  experiences: ExperienceText[];
}> = {
  ko: {
    heroBadge: "🔋 자연속 힐링",
    heroLine1: "방전된 일상,",
    heroLine2: "자연에서 풀충전 하자",
    heroP1:
      "사계절 빛나는 풍경과 익사이팅한 체험. 도시의 일상에서 벗어나 자연 속에 충전하고 가세요.",
    heroP2:
      "회원이 되면 특별 프로그램, 익사이팅한 체험을 가장 먼저 누릴 수 있어요. 지금 함께하자!",
    nowHappening: "진행 중인 행사",
    brand: "네이처 스테이",
    signatureSub: "에서만 누리는 특별한 체험",
    signatureDesc:
      "자연이 선물하는 잊지 못할 순간들. 계절마다 다른 익사이팅한 경험이 당신을 기다립니다.",
    memberOnly: "구독자 전용",
    exploreAll: "모든 체험 둘러보기",
    experiences: [
      { title: "썸머 워터파크", desc: "산수화 속 호수 수영장에서 즐기는 짜릿한 여름", tag: "여름" },
      { title: "동굴 탐험 체험", desc: "신비로운 동굴 속으로 떠나는 가을 탐험", tag: "가을" },
      { title: "단풍 바베큐 파티", desc: "단풍 즐기며 군밤 먹고, 통돼지 바베큐까지", tag: "가을" },
      { title: "밤 별보기 축제", desc: "쏟아지는 별과 별똥별을 잔디밭에 누워 바라보는 밤", tag: "밤" },
      { title: "얼음썰매 캠핑", desc: "호수 얼음썰매와 잔디밭 눈썰매를 무료로 마음껏", tag: "겨울" },
      { title: "템플스테이", desc: "일상을 벗어나 나를 알아가는 힐링 시간", tag: "상시" },
    ],
  },
  en: {
    heroBadge: "🔋 Healing in Nature",
    heroLine1: "Running on empty?",
    heroLine2: "Recharge in nature",
    heroP1:
      "Landscapes that shine in every season and thrilling experiences. Step away from city life and recharge in the heart of nature.",
    heroP2:
      "Members get first access to special programs and exciting experiences. Come join us today!",
    nowHappening: "Happening Now",
    brand: "Nature Stay",
    signatureSub: "Experiences you'll only find here",
    signatureDesc:
      "Unforgettable moments, gifted by nature. A different adventure awaits you every season.",
    memberOnly: "Subscribers only",
    exploreAll: "Explore all experiences",
    experiences: [
      { title: "Summer Water Park", desc: "A thrilling summer in a lakeside pool framed like a landscape painting", tag: "Summer" },
      { title: "Cave Exploration", desc: "An autumn adventure deep into a mysterious cave", tag: "Autumn" },
      { title: "Autumn Leaves BBQ Party", desc: "Roasted chestnuts under the fall foliage, plus a whole-pig barbecue", tag: "Autumn" },
      { title: "Stargazing Festival", desc: "Lie back on the lawn under a sky full of stars and shooting stars", tag: "Night" },
      { title: "Ice Sledding Camp", desc: "Ice sledding on the lake and snow sledding on the lawn — all free", tag: "Winter" },
      { title: "Templestay", desc: "A healing escape from everyday life to reconnect with yourself", tag: "Year-round" },
    ],
  },
  zh: {
    heroBadge: "🔋 自然疗愈",
    heroLine1: "电量耗尽的日常，",
    heroLine2: "来大自然充满电吧",
    heroP1: "四季闪耀的风景与精彩刺激的体验。暂别城市的忙碌，来大自然中好好充个电吧。",
    heroP2: "成为会员，即可抢先享受特别项目与精彩体验。现在就加入我们吧！",
    nowHappening: "正在进行的活动",
    brand: "Nature Stay",
    signatureSub: "独家专属的特别体验",
    signatureDesc: "大自然馈赠的难忘时刻。每个季节，都有不一样的精彩体验等着你。",
    memberOnly: "订阅者专享",
    exploreAll: "查看全部体验",
    experiences: [
      { title: "夏日水上乐园", desc: "在山水画般的湖畔泳池，畅享清凉刺激的夏天", tag: "夏季" },
      { title: "洞穴探险体验", desc: "走进神秘洞穴的秋日探险之旅", tag: "秋季" },
      { title: "红叶烧烤派对", desc: "赏红叶、吃烤栗子，还有烤全猪", tag: "秋季" },
      { title: "夜间观星节", desc: "躺在草坪上，仰望漫天繁星与流星", tag: "夜间" },
      { title: "冰橇露营", desc: "湖面冰橇、草坪雪橇，免费尽情畅玩", tag: "冬季" },
      { title: "寺院寄宿", desc: "暂别日常，认识自我的疗愈时光", tag: "常年" },
    ],
  },
};

export default async function Home() {
  const t = messages[await getLocale()];
  const experiences = experienceMeta.map((m, i) => ({ ...m, ...t.experiences[i] }));
  return (
    <>
      {/* ── 1. 히어로 (배경 영상) ───────────────── */}
      <section className="relative flex min-h-[90vh] items-center overflow-hidden">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="/hero-poster.jpg"
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/70" />
        <div className="container-x relative pt-20">
          <div className="max-w-3xl fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-sm">
              {t.heroBadge}
            </span>
            <h1 className="mt-5 text-white">
              <span className="block text-[2.125rem] font-extrabold sm:text-[2.5rem] md:text-[3.25rem]">
                {t.heroLine1}
              </span>
              <span className="mt-[8.5px] block text-[2.25rem] font-extrabold leading-[1.1] sm:mt-[14.5px] sm:text-[3.4375rem] md:text-[3.9375rem]">
                {t.heroLine2}
              </span>
            </h1>
            <HeroCta />
            <div className="mt-12 grid max-w-2xl gap-6 sm:grid-cols-2">
              <p className="text-sm leading-relaxed text-white/80">
                {t.heroP1}
              </p>
              <p className="text-sm leading-relaxed text-white/80">
                {t.heroP2}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 1.5. 진행 중인 행사 (프로모션 캐러셀) ── */}
      <section className="pt-12 pb-14 sm:pb-20">
        <div className="container-x">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <p className="eyebrow mb-2">Now Happening</p>
              <h2 className="text-2xl text-foreground sm:text-3xl">{t.nowHappening}</h2>
            </div>
          </div>
          <PromoCarousel />
        </div>
      </section>

      {/* ── 2. ⭐ 시그니처 체험 ───────────────────── */}
      <section className="section-dark py-16 sm:py-24">
        <div className="container-x">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="eyebrow mb-3">Signature Experiences</p>
            <h2 className="text-on-dark">
              <span className="block text-4xl font-extrabold tracking-tight text-white drop-shadow-sm sm:text-6xl">
                {t.brand}
              </span>
              <span className="mt-2 block text-xl font-semibold sm:text-3xl">
                {t.signatureSub}
              </span>
            </h2>
            <p className="mt-5 text-on-dark-muted">
              {t.signatureDesc}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {experiences.map((e) => (
              <article
                key={e.title}
                className="group relative h-80 overflow-hidden rounded-3xl"
              >
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url(${e.img})` }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />

                {e.member && (
                  <div className="absolute right-5 top-5">
                    <span className="rounded-full bg-accent-strong/90 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-white ring-1 ring-white/30">
                      {t.memberOnly}
                    </span>
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="text-xs font-bold uppercase tracking-widest text-white/60">
                    {e.tag}
                  </span>
                  <h3 className="mt-1.5 text-2xl text-white">{e.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{e.desc}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-8 py-3.5 font-bold text-white transition-colors hover:bg-white/10"
            >
              {t.exploreAll} <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── 3. CTA (로그인 상태에 따라 가입 유도 / 체험 안내) ── */}
      <JoinCTA />
    </>
  );
}
