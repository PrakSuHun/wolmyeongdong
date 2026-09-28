"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { AuthShell } from "@/components/AuthShell";
import { Field } from "@/components/ui/Field";
import { localizeAuthError } from "@/lib/authId";
import type { Messages } from "@/lib/i18n/config";
import { useLocale } from "@/lib/i18n/client";

const messages: Messages<{
  title: string;
  subtitle: string;
  mismatch: string;
  failed: string;
  doneTitle: string;
  doneBody: string;
  goLogin: string;
  invalidLink: string;
  pwLabel: string;
  pw2Label: string;
  pwPlaceholder: string;
  pw2Placeholder: string;
  changing: string;
  submit: string;
}> = {
  ko: {
    title: "새 비밀번호 설정",
    subtitle: "새로 사용할 비밀번호를 입력해주세요.",
    mismatch: "비밀번호가 일치하지 않습니다.",
    failed: "변경 중 오류가 발생했습니다.",
    doneTitle: "✅ 비밀번호가 변경되었습니다",
    doneBody: "새 비밀번호로 로그인해주세요.",
    goLogin: "로그인하러 가기",
    invalidLink:
      "유효한 비밀번호 재설정 링크로 접속해야 합니다. 비밀번호 찾기를 통해 받은 메일의 링크를 다시 눌러주세요.",
    pwLabel: "새 비밀번호",
    pw2Label: "새 비밀번호 확인",
    pwPlaceholder: "6자 이상",
    pw2Placeholder: "비밀번호 재입력",
    changing: "변경 중…",
    submit: "비밀번호 변경",
  },
  en: {
    title: "Set a new password",
    subtitle: "Enter the new password you'd like to use.",
    mismatch: "Passwords don't match.",
    failed: "Something went wrong while updating. Please try again.",
    doneTitle: "✅ Your password has been changed",
    doneBody: "Please log in with your new password.",
    goLogin: "Go to login",
    invalidLink:
      "Please open this page from a valid password reset link. Tap the link in the email you received from \"Reset password\" again.",
    pwLabel: "New password",
    pw2Label: "Confirm new password",
    pwPlaceholder: "At least 6 characters",
    pw2Placeholder: "Re-enter password",
    changing: "Updating…",
    submit: "Change password",
  },
  zh: {
    title: "设置新密码",
    subtitle: "请输入你要使用的新密码。",
    mismatch: "两次输入的密码不一致。",
    failed: "修改时出错，请稍后重试。",
    doneTitle: "✅ 密码已修改",
    doneBody: "请使用新密码登录。",
    goLogin: "前往登录",
    invalidLink: "请通过有效的密码重置链接访问。请重新点击「找回密码」邮件中的链接。",
    pwLabel: "新密码",
    pw2Label: "确认新密码",
    pwPlaceholder: "至少 6 位",
    pw2Placeholder: "再次输入密码",
    changing: "修改中…",
    submit: "修改密码",
  },
};

export default function UpdatePasswordPage() {
  const router = useRouter();
  const locale = useLocale();
  const t = messages[locale];
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  // 복구 세션 확인 (이메일 링크 → /auth/callback 에서 세션 교환 후 진입)
  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getSession().then(({ data }) => {
      setReady(!!data.session);
    });
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = new FormData(e.currentTarget);
    const password = String(form.get("password") || "");
    const password2 = String(form.get("password2") || "");
    if (password !== password2) return setError(t.mismatch);

    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? localizeAuthError(err.message, locale) : t.failed);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell
      title={t.title}
      subtitle={t.subtitle}
      footer={null}
    >
      {done ? (
        <div className="rounded-xl border border-accent/40 bg-accent/5 p-6 text-center">
          <p className="text-lg font-bold text-foreground">{t.doneTitle}</p>
          <p className="mt-2 text-sm text-muted">{t.doneBody}</p>
          <button
            onClick={() => router.push("/login")}
            className="mt-5 rounded-full bg-accent px-6 py-2.5 text-sm font-bold text-on-dark hover:bg-accent-strong"
          >
            {t.goLogin}
          </button>
        </div>
      ) : !ready ? (
        <p className="rounded-lg bg-amber-500/15 px-4 py-3 text-sm text-amber-700">
          {t.invalidLink}
        </p>
      ) : (
        <form onSubmit={onSubmit} className="space-y-4">
          <Field label={t.pwLabel} name="password" type="password" placeholder={t.pwPlaceholder} required minLength={6} autoComplete="new-password" />
          <Field label={t.pw2Label} name="password2" type="password" placeholder={t.pw2Placeholder} required minLength={6} autoComplete="new-password" />

          {error && (
            <p className="rounded-lg bg-red-500/15 px-4 py-3 text-sm text-red-600">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-accent py-3.5 font-bold text-on-dark transition-colors hover:bg-accent-strong disabled:opacity-60"
          >
            {loading ? t.changing : t.submit}
          </button>
        </form>
      )}
    </AuthShell>
  );
}
