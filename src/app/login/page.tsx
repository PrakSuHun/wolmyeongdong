"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useUser } from "@/lib/useUser";
import { idToEmail, localizeAuthError } from "@/lib/authId";
import { korToEng } from "@/lib/korToEng";
import { AuthShell } from "@/components/AuthShell";
import { Field } from "@/components/ui/Field";
import type { Messages } from "@/lib/i18n/config";
import { useLocale } from "@/lib/i18n/client";

const messages: Messages<{
  title: string;
  subtitle: string;
  notMember: string;
  subscribe: string;
  idLabel: string;
  idPlaceholder: string;
  pwLabel: string;
  pwPlaceholder: string;
  loggingIn: string;
  login: string;
  failed: string;
}> = {
  ko: {
    title: "로그인",
    subtitle: "다시 오신 것을 환영합니다. 네이처 스테이의 소식을 만나보세요.",
    notMember: "아직 회원이 아니신가요?",
    subscribe: "구독하기",
    idLabel: "아이디",
    idPlaceholder: "아이디",
    pwLabel: "비밀번호",
    pwPlaceholder: "비밀번호",
    loggingIn: "로그인 중…",
    login: "로그인",
    failed: "로그인에 실패했습니다.",
  },
  en: {
    title: "Log in",
    subtitle: "Welcome back. Catch up on the latest from Nature Stay.",
    notMember: "Not a member yet?",
    subscribe: "Subscribe",
    idLabel: "ID",
    idPlaceholder: "Your ID",
    pwLabel: "Password",
    pwPlaceholder: "Password",
    loggingIn: "Logging in…",
    login: "Log in",
    failed: "Login failed. Please try again.",
  },
  zh: {
    title: "登录",
    subtitle: "欢迎回来，来看看 Nature Stay 的最新动态吧。",
    notMember: "还不是会员？",
    subscribe: "立即订阅",
    idLabel: "账号",
    idPlaceholder: "账号",
    pwLabel: "密码",
    pwPlaceholder: "密码",
    loggingIn: "登录中…",
    login: "登录",
    failed: "登录失败，请重试。",
  },
};

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/";
  const { user, ready } = useUser();
  const locale = useLocale();
  const t = messages[locale];
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");

  // 이미 로그인한 회원은 로그인 페이지에 머물 필요가 없다.
  useEffect(() => {
    if (ready && user) router.replace(next);
  }, [ready, user, next, router]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    setLoading(true);
    try {
      const supabase = createClient();
      // 🧪 테스트 계정: 아이디가 'test'면 비밀번호 없이 로그인 (내부 test 비번 자동 사용)
      const id = loginId.trim();
      const isTest = id.toLowerCase() === "test";
      const { error } = await supabase.auth.signInWithPassword({
        email: idToEmail(id),
        password: isTest ? "test1234" : password,
      });
      if (error) {
        throw new Error(localizeAuthError(error.message, locale));
      }
      router.push(next);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : t.failed);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell
      title={t.title}
      subtitle={t.subtitle}
      footer={
        <>
          {t.notMember}{" "}
          <Link href="/signup" className="font-semibold text-accent hover:text-accent-strong">
            {t.subscribe}
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        <Field
          label={t.idLabel}
          name="login_id"
          type="text"
          placeholder={t.idPlaceholder}
          required
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          value={loginId}
          onChange={(e) => setLoginId(korToEng(e.target.value))}
        />
        <Field
          label={t.pwLabel}
          name="password"
          type="password"
          placeholder={t.pwPlaceholder}
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(korToEng(e.target.value))}
        />

        {error && (
          <p className="rounded-lg bg-red-500/15 px-4 py-3 text-sm text-red-300">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-accent py-3.5 font-bold text-on-dark transition-colors hover:bg-accent-strong disabled:opacity-60"
        >
          {loading ? t.loggingIn : t.login}
        </button>

      </form>
    </AuthShell>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
