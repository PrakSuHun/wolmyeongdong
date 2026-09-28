import { PageHero } from "@/components/PageHero";
import { JoinCTA } from "@/components/JoinCTA";
import { Faq } from "@/components/Faq";
import { getLocale } from "@/lib/i18n/server";
import type { Messages } from "@/lib/i18n/config";

const HERO =
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=80";

const messages: Messages<{
  metaTitle: string;
  heroTitle: string;
  heroSubtitle: string;
  items: { q: string; a: string }[];
}> = {
  ko: {
    metaTitle: "자주 묻는 질문 — 네이처 스테이",
    heroTitle: "자주 묻는 질문",
    heroSubtitle: "궁금하신 점을 모았습니다. 더 궁금한 점은 문의해 주세요.",
    items: [
      {
        q: "네이처 스테이는 누구나 방문할 수 있나요?",
        a: "네이처 스테이는 원칙적으로 기독교복음선교회 정식 교인과 동반한 경우에만 출입이 가능합니다. 입장료는 받지 않으며, 신앙인이 아니어도 자연 속 휴식을 즐기고 싶거나 특별한 공간을 체험하고 싶은 분 누구나 환영합니다.",
      },
      {
        q: "방문하려면 사전 예약이 필요한가요?",
        a: "네. 방문객 안전과 질서 유지를 위해 사전 예약제로 운영됩니다. 회원가입을 통해 예약하실 수 있으며, 승인 여부는 개별 문자로 발송드립니다. 입장하실 때는 네이처 스테이 정문 안내소에서 입장 절차를 진행하셔야 합니다.",
      },
      {
        q: "네이처 스테이는 어떻게 가나요?",
        a: "네이처 스테이는 충청남도 금산군 진산면에 위치해 있습니다.\n\n• 자가용 이용 시: 내비게이션에 '월명동'을 입력하시면 명막골 주차장으로 안내됩니다. 주차 후 네이처 스테이 앞 안내소를 거쳐 입장 절차를 진행하시면 됩니다.\n• 대중교통 이용 시: 금산 또는 마전 시외버스터미널 도착 후 택시로 약 20분 소요됩니다. (사전 예약 시 단체 차량 연계 가능)\n• 셔틀버스: 일부 행사 시 교회나 지역에서 단체 운영하는 셔틀버스를 이용하실 수 있습니다.",
      },
      { q: "회원가입은 어떻게 하나요?", a: "상단의 '회원가입' 버튼을 눌러 이름·이메일·비밀번호만 입력하면 가입이 완료됩니다. 가입은 무료입니다." },
      { q: "회원이 되면 어떤 점이 좋나요?", a: "회원 전용 프로그램 소식과 행사 안내를 가장 먼저 받아보실 수 있고, 사진 공모전 등 다양한 회원 활동에 참여하실 수 있습니다." },
      { q: "회원 정보는 안전하게 보호되나요?", a: "모든 회원 정보는 안전하게 암호화되어 관리되며, 동의 없이 외부에 제공되지 않습니다." },
    ],
  },
  en: {
    metaTitle: "FAQ — Nature Stay",
    heroTitle: "Frequently Asked Questions",
    heroSubtitle: "Here are the questions we hear most. If there's anything else, just ask us.",
    items: [
      {
        q: "Can anyone visit Nature Stay?",
        a: "As a rule, entry to Nature Stay is available only when accompanied by a registered member of Christian Gospel Mission. There is no admission fee, and you don't need to be a person of faith — anyone who wants to rest in nature or experience a truly special place is warmly welcome.",
      },
      {
        q: "Do I need to book in advance?",
        a: "Yes. To keep every visit safe and orderly, we operate on a reservation-only basis. You can book after signing up as a member, and we'll let you know by text message whether your visit is approved. On arrival, please complete the entry process at the information desk by the main gate.",
      },
      {
        q: "How do I get to Nature Stay?",
        a: "Nature Stay is located in Jinsan-myeon, Geumsan-gun, Chungcheongnam-do, South Korea.\n\n• By car: Enter 'Wolmyeong-dong' (월명동) in your navigation and it will guide you to Myeongmakgol Parking Lot. After parking, head to the information desk in front of Nature Stay to complete entry.\n• By public transport: From Geumsan or Majeon Intercity Bus Terminal, it's about a 20-minute taxi ride. (Group transport can be arranged with an advance reservation.)\n• Shuttle bus: For some events, shuttle buses run by churches or local groups are available.",
      },
      { q: "How do I sign up?", a: "Tap the 'Sign up' button at the top and enter just your name, email and password — that's it. Membership is free." },
      { q: "What are the benefits of membership?", a: "You'll be the first to hear about member-only programs and upcoming events, and you can join a range of member activities such as photography contests." },
      { q: "Is my personal information kept safe?", a: "All member information is securely encrypted and managed, and it is never shared with third parties without your consent." },
    ],
  },
  zh: {
    metaTitle: "常见问题 — Nature Stay",
    heroTitle: "常见问题",
    heroSubtitle: "我们整理了大家常问的问题。如有其他疑问，欢迎随时咨询。",
    items: [
      {
        q: "任何人都可以参观 Nature Stay 吗？",
        a: "原则上，只有在基督教福音宣教会正式信徒的陪同下才可进入 Nature Stay。我们不收取门票；即使你没有宗教信仰，只要想在大自然中休憩，或想体验这片特别的空间，都热烈欢迎。",
      },
      {
        q: "参观需要提前预约吗？",
        a: "需要。为保障访客安全与秩序，我们实行预约制。注册会员后即可预约，审核结果将通过短信单独通知。入场时，请在 Nature Stay 正门服务台办理入场手续。",
      },
      {
        q: "如何前往 Nature Stay？",
        a: "Nature Stay 位于韩国忠清南道锦山郡珍山面。\n\n• 自驾：在导航中输入「월명동（月明洞）」，即可导航至明幕谷停车场。停车后，请前往 Nature Stay 门前的服务台办理入场手续。\n• 公共交通：抵达锦山或马田长途汽车站后，乘出租车约 20 分钟。（提前预约可安排团体车辆接送）\n• 班车：部分活动期间，可乘坐由教会或地区团体运营的班车。",
      },
      { q: "如何注册会员？", a: "点击页面上方的「注册」按钮，只需填写姓名、邮箱和密码即可完成注册。注册完全免费。" },
      { q: "成为会员有什么好处？", a: "你可以第一时间收到会员专属活动资讯和各类活动通知，还能参加摄影比赛等丰富的会员活动。" },
      { q: "会员信息会得到安全保护吗？", a: "所有会员信息均经过安全加密管理，未经你的同意绝不会提供给第三方。" },
    ],
  },
};

export async function generateMetadata() {
  const t = messages[await getLocale()];
  return { title: t.metaTitle };
}

export default async function FaqPage() {
  const t = messages[await getLocale()];

  return (
    <>
      <PageHero title={t.heroTitle} subtitle={t.heroSubtitle} image={HERO} />

      <section className="py-16 sm:py-24">
        <div className="container-x max-w-3xl">
          <Faq items={t.items} defaultOpen={null} />
        </div>
      </section>

      <JoinCTA />
    </>
  );
}
