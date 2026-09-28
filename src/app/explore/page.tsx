import { PageHero } from "@/components/PageHero";
import { JoinCTA } from "@/components/JoinCTA";
import { SeasonViewer } from "@/components/SeasonViewer";
import { getLocale } from "@/lib/i18n/server";
import type { Messages } from "@/lib/i18n/config";

const HERO =
  "https://images.unsplash.com/photo-1454942901704-3c44c11b2ad1?auto=format&fit=crop&w=2000&q=80";

const sliceImgs = [
  "/season-spring.jpg",
  "/season-summer.jpg",
  "/season-autumn.jpg",
  "/season-winter.jpg",
  "/night.jpg",
];

const spotMeta = [
  { img: "/lawn-field.jpg", pos: "center" },
  { img: "/water-main.jpg", pos: "center" },
  { img: "/oasis-falls.png", pos: "center" },
  { img: "/rock-landscape.jpg", pos: "center" },
];

const messages: Messages<{
  metaTitle: string;
  heroTitle: string;
  heroSubtitle: string;
  spotsTitle: string;
  spotsDesc: string;
  seasonsTitle: string;
  seasonsDesc: string;
  seasons: string[];
  spots: { name: string; tag: string; desc: string }[];
}> = {
  ko: {
    metaTitle: "둘러보기 — 네이처 스테이",
    heroTitle: "둘러보기",
    heroSubtitle: "네이처 스테이 곳곳의 아름다운 명소를 미리 만나보세요.",
    spotsTitle: "대표 명소",
    spotsDesc: "네이처 스테이 곳곳의 아름다운 명소를 미리 만나보세요.",
    seasonsTitle: "계절마다 다른 얼굴",
    seasonsDesc:
      "봄꽃, 여름 계곡, 가을 단풍, 겨울 설경까지. 언제 찾아도 새로운 풍경이 당신을 맞이합니다.",
    seasons: ["봄", "여름", "가을", "겨울", "밤"],
    spots: [
      { name: "잔디밭", tag: "잔디밭", desc: "넓게 펼쳐진 초록 잔디에 누워 하늘을 바라보며 깊은 숨을 들이쉬어보세요." },
      { name: "월명호수", tag: "월명호", desc: "에메랄드 빛 물결과 시원한 폭포수. 더위도, 무거운 생각도 어느새 싸-악 씻겨내려갑니다." },
      { name: "오아시스 폭포", tag: "폭포", desc: "월명동 세 폭포 중 가장 오래된 곳. 웅장한 두 폭포와 달리 정갈하고 자연스러운 멋이 살아 있는 공간입니다." },
      { name: "야심작", tag: "돌조경", desc: "가로 200m·높이 35m, 세계 최대 규모의 돌조경. 수백 개의 자연석과 소나무·꽃이 어우러진 웅장한 조화로, 다섯 번 무너지고도 다시 쌓아 올린 집념의 걸작입니다." },
    ],
  },
  en: {
    metaTitle: "Explore — Nature Stay",
    heroTitle: "Explore",
    heroSubtitle: "Get a first look at the beautiful spots waiting for you across Nature Stay.",
    spotsTitle: "Signature Spots",
    spotsDesc: "Get a first look at the beautiful spots waiting for you across Nature Stay.",
    seasonsTitle: "A New Face Every Season",
    seasonsDesc:
      "Spring blossoms, summer streams, autumn foliage and snowy winter scenes. Whenever you come, a fresh landscape is here to greet you.",
    seasons: ["Spring", "Summer", "Autumn", "Winter", "Night"],
    spots: [
      { name: "The Lawn", tag: "Lawn", desc: "Lie back on the wide green lawn, gaze up at the sky and take a long, deep breath." },
      { name: "Wolmyeong Lake", tag: "Lake", desc: "Emerald ripples and cool, rushing falls. The heat and the heavy thoughts simply wash away." },
      { name: "Oasis Falls", tag: "Waterfall", desc: "The oldest of Wolmyeong-dong's three waterfalls. Unlike its two grand neighbors, it keeps a neat, natural charm all its own." },
      { name: "The Masterpiece", tag: "Rock Garden", desc: "At 200 m wide and 35 m high, this is the world's largest rock landscape. Hundreds of natural stones, pine trees, and flowers come together in a magnificent harmony—a remarkable masterpiece rebuilt five times after collapsing." },
    ],
  },
  zh: {
    metaTitle: "探索 — Nature Stay",
    heroTitle: "探索",
    heroSubtitle: "提前领略 Nature Stay 各处的美丽景点。",
    spotsTitle: "代表景点",
    spotsDesc: "提前领略 Nature Stay 各处的美丽景点。",
    seasonsTitle: "四季各有风貌",
    seasonsDesc: "春花、夏溪、秋枫、冬雪。无论何时到访，都有崭新的风景在等候你。",
    seasons: ["春", "夏", "秋", "冬", "夜"],
    spots: [
      { name: "草坪", tag: "草坪", desc: "躺在辽阔的绿色草坪上，仰望天空，深深地吸一口气。" },
      { name: "月明湖", tag: "湖泊", desc: "翡翠般的碧波与清凉的瀑布。炎热与烦忧，都在不知不觉间被一扫而空。" },
      { name: "绿洲瀑布", tag: "瀑布", desc: "月明洞三座瀑布中历史最悠久的一座。不同于另外两座的雄伟壮观，这里保留着清雅自然的韵味。" },
      { name: "野心之作", tag: "石景", desc: "宽 200 米、高 35 米，是世界最大规模的石景。数百块天然石、松树与花卉交相辉映，气势恢宏；历经五次倒塌后重新堆砌而成，是一件凝聚匠心与坚持的杰作。" },
    ],
  },
};

export async function generateMetadata() {
  const t = messages[await getLocale()];
  return { title: t.metaTitle };
}

export default async function ExplorePage() {
  const t = messages[await getLocale()];
  const slices = t.seasons.map((label, i) => ({ label, img: sliceImgs[i] }));
  const spots = t.spots.map((s, i) => ({ ...s, ...spotMeta[i] }));

  return (
    <>
      <PageHero
        title={t.heroTitle}
        subtitle={t.heroSubtitle}
        image={HERO}
      />

      <section className="py-16 sm:py-24">
        <div className="container-x">
          <div className="mb-12 text-center">
            <p className="eyebrow mb-3">Spots</p>
            <h2 className="text-4xl text-foreground sm:text-5xl">{t.spotsTitle}</h2>
            <p className="mx-auto mt-4 max-w-xl text-muted">
              {t.spotsDesc}
            </p>
          </div>
          <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
            {spots.map((s) => (
              <article
                key={s.name}
                className="group overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-accent/50"
              >
                <div className="relative h-72 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${s.img})`, backgroundPosition: s.pos }}
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-accent/90 px-3 py-1 text-xs font-semibold text-background">
                    {s.tag}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl text-foreground">{s.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {s.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 사계절 풍경 */}
      <section className="border-t border-border py-16 sm:py-24">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow mb-3">Four Seasons</p>
              <h2 className="max-w-xl text-4xl text-foreground sm:text-5xl">
                {t.seasonsTitle}
              </h2>
            </div>
            <p className="max-w-sm text-sm text-muted">
              {t.seasonsDesc}
            </p>
          </div>
          <div className="mt-10">
            <SeasonViewer slices={slices} />
          </div>
        </div>
      </section>

      <JoinCTA />
    </>
  );
}
