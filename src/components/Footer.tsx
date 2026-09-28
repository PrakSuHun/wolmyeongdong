"use client";

import Link from "next/link";
import { useUser } from "@/lib/useUser";
import { useLocale } from "@/lib/i18n/client";
import type { Messages } from "@/lib/i18n/config";

const messages: Messages<{
  exploreCol: { title: string; links: { href: string; label: string }[] };
  brand: string;
  about: string;
  address: string;
  info: string;
  myPage: string;
  logout: string;
  subscribe: string;
  login: string;
  tagline: string;
}> = {
  ko: {
    exploreCol: {
      title: "둘러보기",
      links: [
        { href: "/explore", label: "명소·자연" },
        { href: "/events", label: "행사·이벤트" },
        { href: "/about", label: "소개" },
        { href: "/faq", label: "자주 묻는 질문" },
      ],
    },
    brand: "네이처 스테이",
    about:
      "자연 속에서 만나는 새로운 나. 네이처 스테이는 아름다운 자연과 함께하는 특별한 경험을 제공합니다.",
    address: "📍 충남 금산군 진산면",
    info: "안내",
    myPage: "마이페이지",
    logout: "로그아웃",
    subscribe: "구독하기",
    login: "로그인",
    tagline: "자연 속에서 만나는 새로운 나",
  },
  en: {
    exploreCol: {
      title: "Explore",
      links: [
        { href: "/explore", label: "Sights & Nature" },
        { href: "/events", label: "Events" },
        { href: "/about", label: "About" },
        { href: "/faq", label: "FAQ" },
      ],
    },
    brand: "Nature Stay",
    about:
      "Discover a new you in the heart of nature. Nature Stay offers special experiences surrounded by beautiful natural scenery.",
    address: "📍 Jinsan-myeon, Geumsan-gun, Chungcheongnam-do, Korea",
    info: "Info",
    myPage: "My Page",
    logout: "Log out",
    subscribe: "Subscribe",
    login: "Log in",
    tagline: "Discover a new you in nature",
  },
  zh: {
    exploreCol: {
      title: "探索",
      links: [
        { href: "/explore", label: "景点·自然" },
        { href: "/events", label: "活动" },
        { href: "/about", label: "关于我们" },
        { href: "/faq", label: "常见问题" },
      ],
    },
    brand: "Nature Stay",
    about: "在大自然中遇见全新的自己。Nature Stay 为你带来与美丽自然相伴的特别体验。",
    address: "📍 韩国忠清南道锦山郡珍山面",
    info: "服务",
    myPage: "我的页面",
    logout: "退出登录",
    subscribe: "订阅",
    login: "登录",
    tagline: "在大自然中遇见全新的自己",
  },
};

export function Footer() {
  const { user, ready } = useUser();
  const loggedIn = ready && !!user;
  const t = messages[useLocale()];
  const { exploreCol } = t;

  return (
    <footer className="section-dark border-t border-border-dark">
      <div className="container-x grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <span className="text-2xl font-extrabold text-on-dark">
            {t.brand}
          </span>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-on-dark-muted">
            {t.about}
          </p>
          <p className="mt-6 text-sm text-on-dark-muted">{t.address}</p>
        </div>

        <div>
          <h4 className="mb-4 text-base font-semibold text-on-dark">
            {exploreCol.title}
          </h4>
          <ul className="space-y-2.5">
            {exploreCol.links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm text-on-dark-muted transition-colors hover:text-on-dark"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-base font-semibold text-on-dark">{t.info}</h4>
          <ul className="space-y-2.5">
            {loggedIn ? (
              <>
                <li>
                  <Link
                    href="/account"
                    className="text-sm text-on-dark-muted transition-colors hover:text-on-dark"
                  >
                    {t.myPage}
                  </Link>
                </li>
                <li>
                  <form action="/auth/signout" method="post">
                    <button
                      type="submit"
                      className="text-sm text-on-dark-muted transition-colors hover:text-on-dark"
                    >
                      {t.logout}
                    </button>
                  </form>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link
                    href="/signup"
                    className="text-sm text-on-dark-muted transition-colors hover:text-on-dark"
                  >
                    {t.subscribe}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/login"
                    className="text-sm text-on-dark-muted transition-colors hover:text-on-dark"
                  >
                    {t.login}
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-border-dark">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-on-dark-muted md:flex-row">
          <span>© {new Date().getFullYear()} {t.brand}. All rights reserved.</span>
          <span>{t.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
