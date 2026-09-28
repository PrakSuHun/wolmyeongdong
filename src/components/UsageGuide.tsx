import {
  HeartHandshake,
  CircleCheck,
  MessageCircle,
  Users,
  Dog,
  CookingPot,
  CigaretteOff,
  Trash2,
  CameraOff,
  Sprout,
  Mountain,
  Waves,
  Leaf,
  type LucideIcon,
} from "lucide-react";
import { getLocale } from "@/lib/i18n/server";
import type { Messages } from "@/lib/i18n/config";

const ruleIcons: LucideIcon[] = [
  Users,
  Dog,
  CookingPot,
  CigaretteOff,
  Trash2,
  CameraOff,
  Sprout,
  Mountain,
  Waves,
  Leaf,
];

const messages: Messages<{
  title: string;
  intro: string;
  hoursTitle: string;
  hours: { season: string; time: string }[];
  entryNotes: string[];
  eventNotice: string;
  parkingTitle: string;
  parking: string[];
  bannedTitle: string;
  banned: string[];
  rulesTitle: string;
  rules: { title: string; desc: string }[];
}> = {
  ko: {
    title: "네이처 스테이 이용 안내",
    intro:
      "아름다운 자연과 마음을 쉬어가는 네이처 스테이, 서로를 배려하는 작은 마음이 큰 평화를 만듭니다. 네이처 스테이는 누구에게나 열려 있는 쉼의 공간입니다. 모두가 편안하고 평화롭게 머무를 수 있도록 아래의 에티켓을 지켜 주세요.",
    hoursTitle: "입장 및 방문 시간",
    hours: [
      { season: "동절기", time: "오전 9:00 ~ 오후 5:00" },
      { season: "하절기", time: "오전 9:00 ~ 오후 6:00" },
    ],
    entryNotes: [
      "사전 예약 필수",
      "방문 시간 외 출입 불가",
      "정문 안내소에서 입장 예약 확인 필수",
      "네이처 스테이 안내가 필요할 경우 안내소에 신청하시면 가이드가 친절히 안내해 드립니다.",
    ],
    eventNotice: "네이처 스테이에서는 행사가 진행될 경우, 출입이 제한될 수 있습니다.",
    parkingTitle: "주차안내",
    parking: [
      "주차 무료",
      "'명막골 주차장'에 주차 후 진입로를 따라 안내소 방문",
      "네이처 스테이 내 차량 출입 및 주차 제한",
      "노약자 우선 배려 요망",
    ],
    bannedTitle: "반입 금지 물품",
    banned: [
      "식물 및 곤충 채집 도구",
      "알코올 음료",
      "각종 취사도구",
      "전동휠, 전동 킥보드 등 동력 장치",
      "드론 (무인 비행 장치)",
    ],
    rulesTitle: "이용 수칙",
    rules: [
      { title: "보호자 동행 필수 (어린이·노약자)", desc: "만 12세 이하의 어린이 및 노약자는 반드시 보호자와 동행하기 바랍니다." },
      { title: "반려동물 입장 제한", desc: "반려동물은 입장이 제한됩니다." },
      { title: "음식물 섭취는 지정 장소에서만", desc: "음식물 섭취는 지정된 장소(카페, 식당)에서만 가능하며, 시설 내 취사 및 야영 행위는 절대 금합니다." },
      { title: "전 구역 금연·금주 지역", desc: "음주, 흡연, 고성방가, 애정행각 등 다른 이용객에게 방해가 되는 일체의 행위를 금합니다." },
      { title: "쓰레기 되가져가기 및 자율 정리", desc: "'쓰레기 되가져가기 운동'에 동참하여 깨끗한 네이처 스테이 만들기에 협조해 주시기 바랍니다." },
      { title: "무단 촬영 금지", desc: "네이처 스테이 내에서는 촬영이 금지되어 있습니다. 무단으로 촬영 시 퇴장 조치될 수 있습니다." },
      { title: "자연 보호 및 활동 권장 구역 안내", desc: "뱀, 벌, 해충 등이 출현할 수 있으므로 주의하시기 바라며, 지정된 장소 외에는 출입을 금합니다." },
      { title: "등산 시 안전 수칙 (특히 극기봉)", desc: "낙상 사고의 위험이 있으므로 바위나 나무에 오르는 행위를 금합니다." },
      { title: "연못 및 저수장 출입 금지", desc: "연못이나 저수장은 위험하니 출입을 금합니다." },
      { title: "야생동물·식물 보호", desc: "허가받지 않은 야생동물의 포획이나 야생식물의 채취 행위는 처벌될 수 있으니 이를 금해 주시기 바랍니다." },
    ],
  },
  en: {
    title: "Visitor Guide",
    intro:
      "Nature Stay is a place to rest your heart amid beautiful nature — and small acts of consideration for one another create a great sense of peace. Our grounds are a place of rest open to everyone. To help all guests stay comfortably and peacefully, please follow the etiquette below.",
    hoursTitle: "Entry & Visiting Hours",
    hours: [
      { season: "Winter season", time: "9:00 AM – 5:00 PM" },
      { season: "Summer season", time: "9:00 AM – 6:00 PM" },
    ],
    entryNotes: [
      "Advance reservation required",
      "No entry outside visiting hours",
      "Reservations must be confirmed at the main gate information desk",
      "If you'd like a tour of Nature Stay, just ask at the information desk and one of our guides will gladly show you around.",
    ],
    eventNotice: "Access may be restricted while events are taking place at Nature Stay.",
    parkingTitle: "Parking",
    parking: [
      "Free parking",
      "Park at Myeongmakgol Parking Lot, then follow the access road to the information desk",
      "Vehicle entry and parking inside Nature Stay are restricted",
      "Please give priority to elderly people and people with limited mobility",
    ],
    bannedTitle: "Prohibited Items",
    banned: [
      "Tools for collecting plants or insects",
      "Alcoholic beverages",
      "Cooking equipment of any kind",
      "Powered devices such as e-wheels and e-scooters",
      "Drones (unmanned aerial vehicles)",
    ],
    rulesTitle: "Rules for Visitors",
    rules: [
      { title: "Children and Elderly Visitors Must Be Accompanied", desc: "Children aged 12 and under and elderly visitors must be accompanied by a guardian." },
      { title: "No Pets Allowed", desc: "Pets are not permitted on the grounds." },
      { title: "Food in Designated Areas Only", desc: "Food may be eaten only in designated areas (café, restaurant). Cooking and camping on the premises are strictly prohibited." },
      { title: "No Smoking or Drinking Anywhere", desc: "Drinking, smoking, loud singing or shouting, public displays of affection, and any other behavior that disturbs other visitors are prohibited." },
      { title: "Take Your Trash With You", desc: "Please join our 'Take Your Trash Home' campaign and help us keep Nature Stay clean." },
      { title: "No Photography Without Permission", desc: "Photography is not permitted inside Nature Stay. Visitors taking unauthorized photos may be asked to leave." },
      { title: "Nature Protection & Designated Activity Areas", desc: "Snakes, bees and other insects may appear, so please take care. Entry is prohibited outside designated areas." },
      { title: "Hiking Safety (Especially Geukgibong Peak)", desc: "To prevent falls, climbing on rocks or trees is prohibited." },
      { title: "Keep Out of Ponds & Reservoirs", desc: "Ponds and reservoirs are dangerous, so entry is prohibited." },
      { title: "Protect Wildlife & Plants", desc: "Capturing wild animals or collecting wild plants without permission may be punishable by law, so please refrain." },
    ],
  },
  zh: {
    title: "Nature Stay 参观须知",
    intro:
      "Nature Stay 是一个在美丽自然中让心灵休憩的地方，彼此体谅的小小心意，能汇聚成巨大的安宁。这里是向所有人开放的休憩空间。为了让每一位访客都能舒适、安宁地停留，请遵守以下礼仪。",
    hoursTitle: "入场及参观时间",
    hours: [
      { season: "冬季", time: "上午 9:00 ~ 下午 5:00" },
      { season: "夏季", time: "上午 9:00 ~ 下午 6:00" },
    ],
    entryNotes: [
      "须提前预约",
      "参观时间以外不得入场",
      "须在正门服务台确认入场预约",
      "如需 Nature Stay 导览，请向服务台申请，导游将热情为你讲解。",
    ],
    eventNotice: "Nature Stay 举办活动期间，可能会限制入场。",
    parkingTitle: "停车指南",
    parking: [
      "免费停车",
      "请将车停在“明幕谷停车场”，沿入口道路前往服务台",
      "Nature Stay 园区内限制车辆进入及停放",
      "请优先照顾老年人及行动不便者",
    ],
    bannedTitle: "禁止携带物品",
    banned: [
      "植物及昆虫采集工具",
      "酒精饮料",
      "各类炊具",
      "电动平衡车、电动滑板车等动力装置",
      "无人机（无人驾驶飞行器）",
    ],
    rulesTitle: "参观守则",
    rules: [
      { title: "儿童及老年人须由监护人陪同", desc: "12周岁及以下儿童及老年人必须由监护人陪同。" },
      { title: "禁止携带宠物入园", desc: "宠物不得入内。" },
      { title: "仅限在指定场所饮食", desc: "饮食仅限在指定场所（咖啡厅、餐厅）内，园区内严禁烹饪及露营。" },
      { title: "全区禁烟禁酒", desc: "禁止饮酒、吸烟、大声喧哗、亲昵行为等一切妨碍其他访客的行为。" },
      { title: "垃圾请自行带走", desc: "请积极参与“垃圾带回家”活动，共同守护洁净的 Nature Stay。" },
      { title: "未经许可，禁止拍摄", desc: "Nature Stay 园区内禁止拍摄，擅自拍摄者可能会被请离。" },
      { title: "自然保护及指定活动区域须知", desc: "园区内可能出现蛇、蜂及其他害虫，请多加小心；指定场所以外禁止进入。" },
      { title: "登山安全守则（尤其是克己峰）", desc: "为防止坠落事故，禁止攀爬岩石或树木。" },
      { title: "禁止进入池塘及蓄水池", desc: "池塘和蓄水池十分危险，禁止进入。" },
      { title: "保护野生动植物", desc: "未经许可捕捉野生动物或采摘野生植物可能会受到处罚，请勿进行。" },
    ],
  },
};

const TEAL = "#2c7a6b";

/** 네이처 스테이 이용 안내 — 소개 페이지에 포함되는 방문 에티켓 섹션 */
export async function UsageGuide() {
  const t = messages[await getLocale()];
  const rules = t.rules.map((r, i) => ({ ...r, icon: ruleIcons[i] }));

  return (
    <section className="border-t border-border py-16 sm:py-24">
      <div className="container-x max-w-4xl">
        {/* 인트로 카드 */}
        <div className="rounded-[2rem] border border-border bg-background p-7 shadow-sm sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:gap-8">
            <div className="shrink-0">
              <div
                className="flex h-24 w-24 items-center justify-center rounded-full"
                style={{ backgroundColor: `${TEAL}1a` }}
              >
                <HeartHandshake className="h-11 w-11" strokeWidth={1.5} style={{ color: TEAL }} />
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-extrabold text-foreground sm:text-3xl">
                {t.title}
              </h2>
              <p className="mt-3 leading-relaxed text-muted">{t.intro}</p>

              {/* 입장 및 방문 시간 */}
              <div className="mt-6">
                <div className="flex items-center gap-2">
                  <CircleCheck className="h-5 w-5" style={{ color: TEAL }} />
                  <h3 className="font-bold text-foreground">{t.hoursTitle}</h3>
                </div>
                <div className="mt-2 space-y-1 text-muted">
                  {t.hours.map((h) => (
                    <p key={h.season}>
                      {h.season} ｜ {h.time}
                    </p>
                  ))}
                </div>
                <ul className="mt-3 space-y-1.5">
                  {t.entryNotes.map((n) => (
                    <li key={n} className="flex gap-2 leading-relaxed text-muted">
                      <span aria-hidden style={{ color: TEAL }}>
                        •
                      </span>
                      {n}
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex gap-2 text-sm text-muted">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <p className="leading-relaxed">{t.eventNotice}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 주차안내 + 반입 금지 물품 */}
        <div className="mt-14 grid gap-10 sm:grid-cols-2">
          <div>
            <h3 className="border-b-2 border-foreground pb-3 text-xl font-extrabold text-foreground">
              {t.parkingTitle}
            </h3>
            <ul className="mt-5 space-y-3">
              {t.parking.map((n) => (
                <li key={n} className="flex gap-2.5 leading-relaxed text-muted">
                  <span aria-hidden style={{ color: TEAL }}>
                    •
                  </span>
                  {n}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="border-b-2 border-foreground pb-3 text-xl font-extrabold text-foreground">
              {t.bannedTitle}
            </h3>
            <ul className="mt-5 space-y-3">
              {t.banned.map((n) => (
                <li key={n} className="flex gap-2.5 leading-relaxed text-muted">
                  <span aria-hidden style={{ color: TEAL }}>
                    •
                  </span>
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 이용 수칙 */}
        <div className="mt-16">
          <h3 className="border-b-2 border-foreground pb-3 text-xl font-extrabold text-foreground">
            {t.rulesTitle}
          </h3>
          <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2">
            {rules.map((r) => {
              const Icon = r.icon;
              return (
                <div
                  key={r.title}
                  className="relative rounded-2xl border border-border bg-surface px-6 pb-7 pt-12 text-center"
                >
                  <div className="absolute -top-7 left-1/2 -translate-x-1/2">
                    <div
                      className="flex h-14 w-14 items-center justify-center rounded-full shadow-md"
                      style={{ backgroundColor: TEAL }}
                    >
                      <Icon className="h-7 w-7 text-white" strokeWidth={1.6} />
                    </div>
                  </div>
                  <p className="font-bold text-foreground">{r.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{r.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
