import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { JoinCTA } from "@/components/JoinCTA";
import { getLocale } from "@/lib/i18n/server";
import type { Messages } from "@/lib/i18n/config";

const HERO =
  "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=2000&q=80";

type EventItem = {
  img: string;
  badge: string;
  status: "live" | "soon";
  title: string;
  when: string;
  lead: string;
  desc: string;
  list: string[];
};

type Post = { img: string; cat: string; title: string; excerpt: string };

const messages: Messages<{
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroSubtitle: string;
  nowTitle: string;
  nowDesc: string;
  live: string;
  soon: string;
  apply: string;
  soonButton: string;
  newsTitle: string;
  events: EventItem[];
  posts: Post[];
}> = {
  ko: {
    metaTitle: "행사·이벤트 — 네이처 스테이",
    metaDescription: "충남의 청년·대학생을 위한 익사이팅한 행사를 만나보세요.",
    heroTitle: "행사 · 이벤트",
    heroSubtitle: "충남의 청년·대학생을 위한 익사이팅한 행사를 만나보세요.",
    nowTitle: "진행 중인 행사",
    nowDesc: "네이처 스테이에서만 누리는 특별한 행사. 회원이라면 누구나 함께할 수 있어요.",
    live: "진행 중",
    soon: "오픈예정",
    apply: "회원 신청하기",
    soonButton: "🔜 오픈 예정",
    newsTitle: "행사 소식",
    events: [
      {
        img: "/promo-chapel.jpg",
        badge: "상시 모집",
        status: "live",
        title: "템플스테이",
        when: "상시 모집 중 · 러닝타임 약 1시간 30분",
        lead: "일상을 벗어나 나를 알아가는 시간",
        desc: "자연 속에서 일상을 벗어나 자신을 돌아보는 힐링 프로그램입니다. 누구나 가볍게 참여할 수 있어요.",
        list: [
          "① 프로그램 소개",
          "② 작품솔 가이드 — 소나무로 나의 개성 찾기",
          "③ 명상 및 소원 상자",
          "④ 나에게 쓰는 편지",
          "⑤ 조경 가이드 — 삶의 교훈",
          "⑥ 카페 차담",
        ],
      },
      {
        img: "/cave-tour.jpg",
        badge: "가을 축제",
        status: "soon",
        title: "동굴 탐험 체험",
        when: "2026 가을 예정",
        lead: "신비로운 동굴 속으로 떠나는 가을 탐험",
        desc: "가을을 맞아 네이처 스테이의 신비로운 동굴을 탐험하는 축제입니다. 자연이 만든 동굴 속에서 색다른 가을을 만나보세요.",
        list: ["동굴 탐험 코스", "가을 자연 해설 가이드", "회원 우선 안내"],
      },
      {
        img: "/maple-bbq.jpg",
        badge: "가을 축제",
        status: "soon",
        title: "단풍 바베큐 파티",
        when: "2026. 10월 단풍 절정 시즌",
        lead: "단풍 즐기며 군밤 먹고, 통돼지 바베큐까지",
        desc: "이 근방은 대둔산 단풍으로 유명한 단풍 명소예요. 알록달록 물든 단풍을 즐기며 군밤도 먹고, 통돼지 바베큐 파티까지 열리는 가을 대표 축제입니다.",
        list: ["단풍 절정 시즌 운영", "군밤 & 통돼지 바베큐", "가을 포토존"],
      },
      {
        img: "/stargazing.jpg",
        badge: "가을 축제",
        status: "soon",
        title: "밤 별보기 축제",
        when: "2026 가을밤 예정",
        lead: "쏟아지는 별과 별똥별, 그리고 천체망원경",
        desc: "산속이라 밤이 되면 별이 정말 많이 떠요. 특히 가을엔 별똥별도 떨어지죠. 잔디밭에 돗자리를 깔고 누워 별을 보고, 천체망원경도 준비되어 있어 별을 좋아하는 분들께 인기예요.",
        list: ["잔디밭 돗자리 별 관측", "천체망원경 체험", "가을 별똥별 시즌"],
      },
      {
        img: "/snow.jpg",
        badge: "겨울 축제",
        status: "soon",
        title: "얼음썰매 캠핑",
        when: "2026 겨울 예정",
        lead: "호수 얼음썰매 · 잔디밭 눈썰매, 무료로 마음껏",
        desc: "여름에 수영하던 호수가 겨울엔 꽁꽁 얼어 썰매장이 됩니다. 얼음썰매도 타고, 잔디밭에 눈이 쌓이면 눈썰매장으로 변신해요. 군밤·군고구마 잔치와 함께, 돈 안 내고 마음껏 즐기는 신나는 겨울 축제입니다.",
        list: ["호수 얼음썰매 · 잔디밭 눈썰매", "군밤 & 군고구마 잔치", "무료 이용"],
      },
      {
        img: "/symbol-pine.jpg",
        badge: "문화 축제",
        status: "soon",
        title: "돌 · 나무 축제 & 음악회",
        when: "시즌별 예정",
        lead: "네이처 스테이에서 열리는 다채로운 문화 축제",
        desc: "돌축제, 나무축제, 음악회 등 계절마다 다양한 문화 축제가 계속 열립니다. 여기서 열리는 새로운 행사 소식은 구독하시면 가장 먼저 받아보실 수 있어요.",
        list: ["돌축제 · 나무축제", "야외 음악회", "신규 행사 계속 추가"],
      },
      {
        img: "/waterpark-pool.jpg",
        badge: "여름 행사",
        status: "soon",
        title: "썸머 워터파크",
        when: "2026. 8. 15 (토) · 10:00 – 18:00",
        lead: "산수화 속 호수 수영장",
        desc: "최고의 산수화 속 호수 수영장에서 즐기는 짜릿한 여름. 진짜 신선놀음이 뭔지 보여줄게요. Fill you up!",
        list: ["개장 10:00 – 18:00", "자연 속 대형 호수 수영장", "여름 한정 운영"],
      },
    ],
    posts: [
      { img: "/garden.jpg", cat: "행사", title: "봄꽃 축제, 네이처 스테이에 봄이 왔습니다", excerpt: "수만 송이 꽃이 만발한 꽃동산에서 열리는 봄맞이 축제 소식을 전합니다." },
      { img: "/night.jpg", cat: "이야기", title: "별이 쏟아지는 밤, 네이처 스테이의 야경", excerpt: "도시에서는 볼 수 없는 은하수와 별빛 가득한 밤하늘을 소개합니다." },
      { img: "/maple.jpg", cat: "행사", title: "가을 단풍맞이 사진 공모전", excerpt: "네이처 스테이의 가을을 담아주세요. 회원 대상 사진 공모전을 진행합니다." },
    ],
  },
  en: {
    metaTitle: "Events — Nature Stay",
    metaDescription: "Discover exciting events for young people and university students in Chungnam.",
    heroTitle: "Events",
    heroSubtitle: "Discover exciting events made for young people and university students in Chungnam.",
    nowTitle: "Happening Now",
    nowDesc: "Special events you can only enjoy at Nature Stay — open to every member.",
    live: "Live",
    soon: "Coming Soon",
    apply: "Apply as a Member",
    soonButton: "🔜 Coming Soon",
    newsTitle: "Event News",
    events: [
      {
        img: "/promo-chapel.jpg",
        badge: "Open Year-Round",
        status: "live",
        title: "Temple Stay",
        when: "Open for applications anytime · About 1 hr 30 min",
        lead: "Step away from everyday life and get to know yourself",
        desc: "A healing program in the heart of nature where you can leave the daily routine behind and reflect on yourself. Anyone can join, no experience needed.",
        list: [
          "① Program introduction",
          "② Pine Tree Artwork Guide — discover your character through pine trees",
          "③ Meditation & wish box",
          "④ A letter to yourself",
          "⑤ Landscape guide — lessons for life",
          "⑥ Tea time at the café",
        ],
      },
      {
        img: "/cave-tour.jpg",
        badge: "Autumn Festival",
        status: "soon",
        title: "Cave Exploration",
        when: "Planned for autumn 2026",
        lead: "An autumn adventure into a mysterious cave",
        desc: "Celebrate the arrival of autumn with a festival exploring Nature Stay’s mysterious caves. Discover a unique autumn experience inside these caves that have been shaped by nature.",
        list: ["Cave exploration course", "Guided autumn nature talk", "Priority notice for members"],
      },
      {
        img: "/maple-bbq.jpg",
        badge: "Autumn Festival",
        status: "soon",
        title: "Autumn Foliage BBQ Party",
        when: "October 2026 · Peak foliage season",
        lead: "Fall leaves, roasted chestnuts, and a whole-pig barbecue",
        desc: "This area is famous for the autumn colors of Mount Daedun. Take in the vibrant foliage, snack on roasted chestnuts, and join a whole-pig barbecue party — our signature autumn festival.",
        list: ["Held during peak foliage season", "Roasted chestnuts & whole-pig BBQ", "Autumn photo zone"],
      },
      {
        img: "/stargazing.jpg",
        badge: "Autumn Festival",
        status: "soon",
        title: "Night Stargazing Festival",
        when: "Planned for autumn nights 2026",
        lead: "A sky full of stars, shooting stars, and telescopes",
        desc: "Up here in the mountains, the night sky fills with stars — and in autumn you'll even catch shooting stars. Lie back on a mat on the lawn and gaze upward, or take a look through our telescopes. A favorite for star lovers.",
        list: ["Stargazing on mats on the lawn", "Telescope experience", "Autumn shooting-star season"],
      },
      {
        img: "/snow.jpg",
        badge: "Winter Festival",
        status: "soon",
        title: "Ice Sledding Camp",
        when: "Planned for winter 2026",
        lead: "Ice sledding on the lake and snow sledding on the lawn — all free",
        desc: "The lake we swim in all summer freezes solid in winter and becomes a sledding rink. Glide across the ice, and when snow covers the lawn it turns into a snow-sledding hill. With roasted chestnuts and sweet potatoes, it's a fun winter festival you can enjoy to your heart's content — free of charge.",
        list: ["Lake ice sledding · lawn snow sledding", "Roasted chestnut & sweet potato feast", "Free admission"],
      },
      {
        img: "/symbol-pine.jpg",
        badge: "Culture Festival",
        status: "soon",
        title: "Stone & Tree Festival & Concerts",
        when: "Planned each season",
        lead: "A colorful lineup of cultural festivals at Nature Stay",
        desc: "Stone festivals, tree festivals, concerts and more — new cultural events happen every season. Subscribe to be the first to hear about what's coming up.",
        list: ["Stone Festival · Tree Festival", "Outdoor concerts", "New events added regularly"],
      },
      {
        img: "/waterpark-pool.jpg",
        badge: "Summer Event",
        status: "soon",
        title: "Summer Water Park",
        when: "Sat, Aug 15, 2026 · 10:00 – 18:00",
        lead: "A lake pool inside a landscape painting",
        desc: "A thrilling summer in a lake pool straight out of a classic landscape painting. Come experience what true summer bliss feels like!",
        list: ["Open 10:00 – 18:00", "Large natural lake pool", "Summer only"],
      },
    ],
    posts: [
      { img: "/garden.jpg", cat: "Event", title: "Spring Flower Festival — Spring Has Arrived at Nature Stay", excerpt: "News from our spring festival, held in a garden hill blooming with tens of thousands of flowers." },
      { img: "/night.jpg", cat: "Story", title: "A Night Full of Stars: Nature Stay After Dark", excerpt: "Meet a night sky filled with the Milky Way and starlight you can't see in the city." },
      { img: "/maple.jpg", cat: "Event", title: "Autumn Foliage Photo Contest", excerpt: "Capture autumn at Nature Stay. We're holding a photography contest for members." },
    ],
  },
  zh: {
    metaTitle: "活动 — Nature Stay",
    metaDescription: "为忠清南道青年和大学生准备的精彩活动，等你来体验。",
    heroTitle: "活动 · 庆典",
    heroSubtitle: "为忠清南道青年和大学生准备的精彩活动，等你来体验。",
    nowTitle: "进行中的活动",
    nowDesc: "只有在 Nature Stay 才能享受的特别活动，所有会员都可以参加。",
    live: "进行中",
    soon: "即将开放",
    apply: "会员报名",
    soonButton: "🔜 即将开放",
    newsTitle: "活动资讯",
    events: [
      {
        img: "/promo-chapel.jpg",
        badge: "常年招募",
        status: "live",
        title: "寺院寄宿",
        when: "常年招募中 · 时长约 1 小时 30 分钟",
        lead: "走出日常，认识自己的时光",
        desc: "在大自然中暂离日常、回望自我的疗愈项目。任何人都可以轻松参加。",
        list: [
          "① 项目介绍",
          "② 松树艺术作品导览 — 通过松树发现自己的个性",
          "③ 冥想与许愿箱",
          "④ 写给自己的一封信",
          "⑤ 园林导览 — 人生的启示",
          "⑥ 咖啡馆茶叙",
        ],
      },
      {
        img: "/cave-tour.jpg",
        badge: "秋季庆典",
        status: "soon",
        title: "洞穴探险体验",
        when: "预计 2026 年秋季",
        lead: "走进神秘洞穴的秋日探险",
        desc: "迎接秋季，来参加探索 Nature Stay 神秘洞窟的秋日庆典吧。在大自然雕琢而成的洞窟中，感受一场别具一格的秋日之旅。",
        list: ["洞穴探险路线", "秋季自然讲解导览", "会员优先通知"],
      },
      {
        img: "/maple-bbq.jpg",
        badge: "秋季庆典",
        status: "soon",
        title: "红叶烧烤派对",
        when: "2026 年 10 月 · 红叶最佳观赏季",
        lead: "赏红叶、吃烤栗子，还有烤全猪",
        desc: "这一带是以大芚山红叶闻名的赏枫胜地。一边欣赏层林尽染的红叶，一边品尝烤栗子，还有烤全猪派对——这是我们的秋季招牌庆典。",
        list: ["红叶最佳季节举办", "烤栗子 & 烤全猪", "秋日拍照区"],
      },
      {
        img: "/stargazing.jpg",
        badge: "秋季庆典",
        status: "soon",
        title: "夜间观星庆典",
        when: "预计 2026 年秋夜",
        lead: "漫天繁星、流星，还有天文望远镜",
        desc: "身处山中，夜晚满天星斗，秋天还能看到流星。在草坪上铺好垫子躺下看星星，我们还准备了天文望远镜，深受星空爱好者喜爱。",
        list: ["草坪铺垫观星", "天文望远镜体验", "秋季流星季"],
      },
      {
        img: "/snow.jpg",
        badge: "冬季庆典",
        status: "soon",
        title: "冰上雪橇露营",
        when: "预计 2026 年冬季",
        lead: "湖面冰橇 · 草坪雪橇，免费畅玩",
        desc: "夏天用来游泳的湖，到了冬天会结成厚冰，变身雪橇场。可以玩冰橇，草坪积雪后还会变成雪橇坡。再加上烤栗子、烤红薯盛宴，这是一场不用花钱、尽情畅玩的欢乐冬季庆典。",
        list: ["湖面冰橇 · 草坪雪橇", "烤栗子 & 烤红薯盛宴", "免费参加"],
      },
      {
        img: "/symbol-pine.jpg",
        badge: "文化庆典",
        status: "soon",
        title: "石头 · 树木庆典 & 音乐会",
        when: "按季节举办",
        lead: "在 Nature Stay 举办的多彩文化庆典",
        desc: "石头庆典、树木庆典、音乐会等，每个季节都有丰富的文化庆典陆续登场。订阅后即可第一时间收到新活动消息。",
        list: ["石头庆典、树木庆典", "户外音乐会", "新活动持续上新"],
      },
      {
        img: "/waterpark-pool.jpg",
        badge: "夏季活动",
        status: "soon",
        title: "夏日水上乐园",
        when: "2026 年 8 月 15 日（周六）· 10:00 – 18:00",
        lead: "山水画中的湖泊泳池",
        desc: "在宛如山水画般的湖泊泳池中，畅享清凉夏日，体验真正的神仙般惬意！",
        list: ["开放时间 10:00 – 18:00", "自然中的大型湖泊泳池", "夏季限定开放"],
      },
    ],
    posts: [
      { img: "/garden.jpg", cat: "活动", title: "春花庆典：Nature Stay 的春天来了", excerpt: "在数万朵鲜花盛开的花园山丘上，为你带来迎春庆典的消息。" },
      { img: "/night.jpg", cat: "故事", title: "繁星如雨的夜晚：Nature Stay 的夜景", excerpt: "为你介绍城市中看不到的银河与满天星光。" },
      { img: "/maple.jpg", cat: "活动", title: "秋季赏枫摄影大赛", excerpt: "请记录下 Nature Stay 的秋天。我们正在举办会员摄影大赛。" },
    ],
  },
};

export async function generateMetadata() {
  const t = messages[await getLocale()];
  return { title: t.metaTitle, description: t.metaDescription };
}

export default async function EventsPage() {
  const t = messages[await getLocale()];
  const { events, posts } = t;
  return (
    <>
      <PageHero
        title={t.heroTitle}
        subtitle={t.heroSubtitle}
        image={HERO}
      />

      {/* 진행 중인 행사 */}
      <section className="pt-16 pb-10 sm:pt-24 sm:pb-12">
        <div className="container-x">
          <div className="mb-12 text-center">
            <p className="eyebrow mb-3">Now Happening</p>
            <h2 className="text-4xl text-foreground sm:text-5xl">{t.nowTitle}</h2>
            <p className="mx-auto mt-4 max-w-xl text-muted">
              {t.nowDesc}
            </p>
          </div>

          <div className="space-y-12 lg:space-y-16">
            {events.map((e, i) => (
              <article
                key={e.title}
                className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12"
              >
                <div
                  className={`relative h-64 overflow-hidden rounded-3xl shadow-lg shadow-black/10 sm:h-80 ${
                    i % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${e.img})` }}
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-accent/90 px-3 py-1 text-xs font-bold text-background">
                    {e.badge}
                  </span>
                  {e.status === "live" ? (
                    <span className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-rose-500 px-3 py-1 text-xs font-bold text-white">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                      {t.live}
                    </span>
                  ) : (
                    <span className="absolute right-5 top-5 rounded-full bg-black/55 px-3 py-1 text-xs font-bold text-white ring-1 ring-white/30 backdrop-blur-sm">
                      {t.soon}
                    </span>
                  )}
                </div>

                <div>
                  <p className="text-sm font-bold text-muted">{e.when}</p>
                  <h3 className="mt-2 text-3xl text-foreground sm:text-4xl">{e.title}</h3>
                  <p className="mt-2 text-lg font-extrabold text-accent">“{e.lead}”</p>
                  <p className="mt-4 leading-relaxed text-muted">{e.desc}</p>
                  <ul className="mt-6 space-y-2">
                    {e.list.map((item) => (
                      <li key={item} className="flex gap-2.5 text-sm text-foreground">
                        <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  {e.status === "live" ? (
                    <Link
                      href="/events/templestay"
                      className="mt-7 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-sm font-bold text-on-dark transition-colors hover:bg-accent-strong"
                    >
                      {t.apply} <span aria-hidden>→</span>
                    </Link>
                  ) : (
                    <p className="mt-7 inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-bold text-muted">
                      {t.soonButton}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 행사 소식 */}
      <section className="pt-10 pb-16 sm:pt-12 sm:pb-24">
        <div className="container-x">
          <div className="mb-12 text-center">
            <p className="eyebrow mb-3">News</p>
            <h2 className="text-4xl text-foreground sm:text-5xl">{t.newsTitle}</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <article
                key={p.title}
                className="group overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-accent/50"
              >
                <div className="relative h-52 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${p.img})` }}
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                    {p.cat}
                  </span>
                  <h3 className="mt-2 text-xl text-foreground">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{p.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <JoinCTA />
    </>
  );
}
