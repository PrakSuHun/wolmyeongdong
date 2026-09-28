"use client";

import Link from "next/link";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { AuthShell } from "@/components/AuthShell";
import { Field } from "@/components/ui/Field";
import { localizeAuthError } from "@/lib/authId";
import type { Messages } from "@/lib/i18n/config";
import { useLocale } from "@/lib/i18n/client";

const messages: Messages<{
  title: string;
  subtitle: string;
  forgotEmail: string;
  findEmail: string;
  sentTitle: string;
  sentBody: string;
  goLogin: string;
  emailLabel: string;
  sending: string;
  submit: string;
  failed: string;
}> = {
  ko: {
    title: "비밀번호 찾기",
    subtitle: "가입한 이메일로 비밀번호 재설정 링크를 보내드립니다.",
    forgotEmail: "이메일이 기억나지 않나요?",
    findEmail: "아이디(이메일) 찾기",
    sentTitle: "✉️ 메일을 보냈습니다",
    sentBody:
      "메일의 링크를 눌러 새 비밀번호를 설정해주세요. 메일이 보이지 않으면 스팸함도 확인해주세요.",
    goLogin: "로그인으로 이동",
    emailLabel: "이메일",
    sending: "전송 중…",
    submit: "재설정 메일 보내기",
    failed: "메일 전송 중 오류가 발생했습니다.",
  },
  en: {
    title: "Reset password",
    subtitle: "We'll send a password reset link to the email you signed up with.",
    forgotEmail: "Can't remember your email?",
    findEmail: "Find your ID (email)",
    sentTitle: "✉️ Check your inbox",
    sentBody:
      "Click the link in the email to set a new password. If you don't see it, please check your spam folder too.",
    goLogin: "Go to login",
    emailLabel: "Email",
    sending: "Sending…",
    submit: "Send reset link",
    failed: "We couldn't send the email. Please try again.",
  },
  zh: {
    title: "找回密码",
    subtitle: "我们会向您的注册邮箱发送密码重置链接。",
    forgotEmail: "想不起邮箱了？",
    findEmail: "找回账号（邮箱）",
    sentTitle: "✉️ 邮件已发送",
    sentBody: "请点击邮件中的链接设置新密码。如未收到，请查看垃圾邮件箱。",
    goLogin: "前往登录",
    emailLabel: "邮箱",
    sending: "发送中…",
    submit: "发送重置邮件",
    failed: "邮件发送失败，请稍后重试。",
  },
};

export default function ForgotPasswordPage() {
  const locale = useLocale();
  const t = messages[locale];
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") || "").trim();

    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo:
          typeof window !== "undefined"
            ? `${window.location.origin}/auth/callback?next=/auth/update-password`
            : undefined,
      });
      if (error) throw error;
      setSent(true);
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
      footer={
        <>
          {t.forgotEmail}{" "}
          <Link href="/find-email" className="font-bold text-accent hover:text-accent-strong">
            {t.findEmail}
          </Link>
        </>
      }
    >
      {sent ? (
        <div className="rounded-xl border border-accent/40 bg-accent/5 p-6 text-center">
          <p className="text-lg font-bold text-foreground">{t.sentTitle}</p>
          <p className="mt-2 text-sm text-muted">{t.sentBody}</p>
          <Link
            href="/login"
            className="mt-5 inline-block rounded-full bg-accent px-6 py-2.5 text-sm font-bold text-on-dark hover:bg-accent-strong"
          >
            {t.goLogin}
          </Link>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-4">
          <Field label={t.emailLabel} name="email" type="email" placeholder="you@example.com" required autoComplete="email" />

          {error && (
            <p className="rounded-lg bg-red-500/15 px-4 py-3 text-sm text-red-600">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-accent py-3.5 font-bold text-on-dark transition-colors hover:bg-accent-strong disabled:opacity-60"
          >
            {loading ? t.sending : t.submit}
          </button>
        </form>
      )}
    </AuthShell>
  );
}
