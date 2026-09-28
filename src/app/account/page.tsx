import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Locale, Messages } from "@/lib/i18n/config";
import { getLocale } from "@/lib/i18n/server";

const messages: Messages<{
  metaTitle: string;
  member: string;
  welcome: (name: string) => string;
  thanks: string;
  email: string;
  joined: string;
  exclusiveTitle: string;
  exclusiveBody: string;
  logout: string;
}> = {
  ko: {
    metaTitle: "마이페이지 — 네이처 스테이",
    member: "회원",
    welcome: (name) => `${name}님, 환영합니다 👋`,
    thanks: "네이처 스테이 회원으로 함께해주셔서 감사합니다.",
    email: "이메일",
    joined: "가입일",
    exclusiveTitle: "회원 전용 콘텐츠",
    exclusiveBody:
      "곧 회원만을 위한 프로그램 신청, 소식, 자료가 이곳에 제공될 예정입니다.",
    logout: "로그아웃",
  },
  en: {
    metaTitle: "My Page — Nature Stay",
    member: "Member",
    welcome: (name) => `Welcome, ${name} 👋`,
    thanks: "Thank you for being part of the Nature Stay community.",
    email: "Email",
    joined: "Member since",
    exclusiveTitle: "Members-only content",
    exclusiveBody:
      "Program sign-ups, news and resources just for members will be available here soon.",
    logout: "Log out",
  },
  zh: {
    metaTitle: "我的页面 — Nature Stay",
    member: "会员",
    welcome: (name) => `${name}，欢迎你 👋`,
    thanks: "感谢你成为 Nature Stay 的会员。",
    email: "邮箱",
    joined: "注册日期",
    exclusiveTitle: "会员专享内容",
    exclusiveBody: "会员专属的活动报名、最新消息和资料即将在这里上线。",
    logout: "退出登录",
  },
};

const dateLocale: Record<Locale, string> = { ko: "ko-KR", en: "en-US", zh: "zh-CN" };

export async function generateMetadata() {
  const t = messages[await getLocale()];
  return { title: t.metaTitle };
}

export default async function AccountPage() {
  const locale = await getLocale();
  const t = messages[locale];
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const name =
    (user.user_metadata?.full_name as string | undefined) ?? t.member;
  const joined = new Date(user.created_at).toLocaleDateString(dateLocale[locale]);

  return (
    <div className="container-x pb-20 pt-32">
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow mb-3">My Page</p>
        <h1 className="text-4xl text-foreground sm:text-5xl">
          {t.welcome(name)}
        </h1>
        <p className="mt-4 text-muted">{t.thanks}</p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface p-6">
            <span className="text-sm text-muted">{t.email}</span>
            <p className="mt-1 text-lg text-foreground">{user.email}</p>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-6">
            <span className="text-sm text-muted">{t.joined}</span>
            <p className="mt-1 text-lg text-foreground">{joined}</p>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-accent/30 bg-accent/5 p-8">
          <h2 className="text-2xl text-foreground">{t.exclusiveTitle}</h2>
          <p className="mt-2 text-muted">{t.exclusiveBody}</p>
        </div>

        <form action="/auth/signout" method="post" className="mt-10">
          <button className="rounded-full border border-border px-6 py-2.5 text-sm text-muted transition-colors hover:text-foreground">
            {t.logout}
          </button>
        </form>
      </div>
    </div>
  );
}
