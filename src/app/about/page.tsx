import { PageHero } from "@/components/PageHero";
import { JoinCTA } from "@/components/JoinCTA";
import { UsageGuide } from "@/components/UsageGuide";
import { getLocale } from "@/lib/i18n/server";
import type { Messages } from "@/lib/i18n/config";

const valueIcons = ["🌿", "🧘", "🌟"];

const messages: Messages<{
  metaTitle: string;
  heroTitle: string;
  heroSubtitle: string;
  storyTitle: [string, string];
  storyP1: string;
  storyP2: string;
  values: { title: string; desc: string }[];
}> = {
  ko: {
    metaTitle: "소개 — 네이처 스테이",
    heroTitle: "네이처 스테이 소개",
    heroSubtitle: "자연 속에서 만나는 새로운 나, 네이처 스테이입니다.",
    storyTitle: ["자연과 사람이", "함께 성장하는 곳"],
    storyP1:
      "네이처 스테이는 깊은 산자락의 맑은 자연 속에 자리합니다. 봄이면 꽃이 만발하고, 여름엔 시원한 계곡이 흐르며, 가을엔 단풍이, 겨울엔 순백의 설경이 펼쳐집니다.",
    storyP2:
      "이곳을 찾는 모든 분이 자연의 아름다움 속에서 쉼을 얻고, 다양한 사람들과 어울리며 새로운 활력을 채워가길 바랍니다.",
    values: [
      { title: "자연 그대로", desc: "30여 년간 손수 가꿔온 산과 호수, 정원이 사계절 다른 얼굴로 맞이합니다." },
      { title: "쉼과 회복", desc: "분주한 일상을 내려놓고 몸과 마음을 회복하는 시간을 선물합니다." },
      { title: "성장의 경험", desc: "다양한 프로그램과 만남 속에서 새로운 나를 발견합니다." },
    ],
  },
  en: {
    metaTitle: "About — Nature Stay",
    heroTitle: "About Nature Stay",
    heroSubtitle: "Welcome to Nature Stay, where you meet a new you in the heart of nature.",
    storyTitle: ["Where Nature and People", "Grow Together"],
    storyP1:
      "Nature Stay sits amid the clear, unspoiled nature of a deep mountain valley. Flowers burst into bloom in spring, cool streams flow in summer, autumn paints the hills in color, and winter brings a pure white snowscape.",
    storyP2:
      "We hope everyone who visits finds rest in nature's beauty, connects with new people, and leaves with renewed energy.",
    values: [
      { title: "Nature, Just as It Is", desc: "Mountains, lakes and gardens, tended by hand for over 30 years, welcome you with a different face every season." },
      { title: "Rest & Rejuvenation", desc: "Set aside your busy days and give yourself time to restore body and mind." },
      { title: "A Journey of Growth", desc: "Discover a new you through a variety of programs and encounters." },
    ],
  },
  zh: {
    metaTitle: "关于我们 — Nature Stay",
    heroTitle: "关于 Nature Stay",
    heroSubtitle: "在自然中遇见全新的自己——欢迎来到 Nature Stay。",
    storyTitle: ["自然与人", "共同成长的地方"],
    storyP1:
      "Nature Stay 坐落于深山脚下清幽的大自然之中。春天繁花盛开，夏天溪水清凉，秋天红叶满山，冬天则是一片纯白雪景。",
    storyP2: "愿每一位到访的朋友都能在自然之美中得到休憩，与形形色色的人相聚交流，重新充满活力。",
    values: [
      { title: "原生态的自然", desc: "三十余年亲手打理的山峦、湖泊与庭园，四季以不同的面貌迎接你。" },
      { title: "休憩与疗愈", desc: "放下忙碌的日常，送给自己一段修复身心的时光。" },
      { title: "成长之旅", desc: "在丰富的活动与相遇中，遇见全新的自己。" },
    ],
  },
};

const IMG = {
  story: "/about-story.png",
};

export async function generateMetadata() {
  const t = messages[await getLocale()];
  return { title: t.metaTitle };
}

export default async function AboutPage() {
  const t = messages[await getLocale()];
  const values = t.values.map((v, i) => ({ ...v, icon: valueIcons[i] }));

  return (
    <>
      <PageHero
        title={t.heroTitle}
        subtitle={t.heroSubtitle}
        video="/about.mp4"
        poster="/about-poster.jpg"
      />

      <section className="py-16 sm:py-24">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="eyebrow mb-3">Our Story</p>
            <h2 className="text-4xl text-foreground sm:text-5xl">
              {t.storyTitle[0]}
              <br />
              {t.storyTitle[1]}
            </h2>
            <p className="mt-6 leading-relaxed text-muted">{t.storyP1}</p>
            <p className="mt-4 leading-relaxed text-muted">{t.storyP2}</p>
          </div>
          <div
            className="h-96 rounded-3xl bg-cover bg-center"
            style={{ backgroundImage: `url(${IMG.story})` }}
          />
        </div>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {values.map((v) => (
            <div
              key={v.title}
              className="rounded-2xl border border-border bg-surface p-8"
            >
              <div className="text-4xl">{v.icon}</div>
              <h3 className="mt-5 text-2xl text-foreground">{v.title}</h3>
              <p className="mt-3 text-muted">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 이용 안내 (방문 에티켓) */}
      <UsageGuide />

      <JoinCTA />
    </>
  );
}
