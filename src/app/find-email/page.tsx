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
  forgotPw: string;
  findPw: string;
  foundLabel: string;
  goLogin: string;
  nameLabel: string;
  namePlaceholder: string;
  phoneLabel: string;
  notFound: string;
  searching: string;
  submit: string;
  failed: string;
}> = {
  ko: {
    title: "아이디(이메일) 찾기",
    subtitle: "가입 시 입력한 이름과 전화번호로 가입된 이메일을 확인하세요.",
    forgotPw: "비밀번호를 잊으셨나요?",
    findPw: "비밀번호 찾기",
    foundLabel: "가입된 이메일",
    goLogin: "로그인하러 가기",
    nameLabel: "이름",
    namePlaceholder: "홍길동",
    phoneLabel: "전화번호",
    notFound: "일치하는 회원 정보를 찾을 수 없습니다. 입력 내용을 확인해주세요.",
    searching: "조회 중…",
    submit: "이메일 찾기",
    failed: "조회 중 오류가 발생했습니다.",
  },
  en: {
    title: "Find your ID (email)",
    subtitle: "Enter the name and phone number you signed up with to find your registered email.",
    forgotPw: "Forgot your password?",
    findPw: "Reset password",
    foundLabel: "Registered email",
    goLogin: "Go to login",
    nameLabel: "Name",
    namePlaceholder: "Jane Doe",
    phoneLabel: "Phone number",
    notFound: "We couldn't find a matching member. Please check your details and try again.",
    searching: "Searching…",
    submit: "Find my email",
    failed: "Something went wrong while searching. Please try again.",
  },
  zh: {
    title: "找回账号（邮箱）",
    subtitle: "请输入注册时填写的姓名和手机号，查询已注册的邮箱。",
    forgotPw: "忘记密码了？",
    findPw: "找回密码",
    foundLabel: "已注册邮箱",
    goLogin: "前往登录",
    nameLabel: "姓名",
    namePlaceholder: "张三",
    phoneLabel: "手机号",
    notFound: "未找到匹配的会员信息，请核对后重试。",
    searching: "查询中…",
    submit: "查找邮箱",
    failed: "查询时出错，请稍后重试。",
  },
};

export default function FindEmailPage() {
  const locale = useLocale();
  const t = messages[locale];
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [notFound, setNotFound] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setResult(null);
    setNotFound(false);
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "").trim();
    const phone = String(form.get("phone") || "").trim();

    setLoading(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase.rpc("find_member_email", {
        p_name: name,
        p_phone: phone,
      });
      if (error) throw error;
      if (data) setResult(data as string);
      else setNotFound(true);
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
          {t.forgotPw}{" "}
          <Link href="/forgot-password" className="font-bold text-accent hover:text-accent-strong">
            {t.findPw}
          </Link>
        </>
      }
    >
      {result ? (
        <div className="rounded-xl border border-accent/40 bg-accent/5 p-6 text-center">
          <p className="text-sm text-muted">{t.foundLabel}</p>
          <p className="mt-2 text-2xl font-bold text-foreground">{result}</p>
          <Link
            href="/login"
            className="mt-5 inline-block rounded-full bg-accent px-6 py-2.5 text-sm font-bold text-on-dark hover:bg-accent-strong"
          >
            {t.goLogin}
          </Link>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-4">
          <Field label={t.nameLabel} name="name" type="text" placeholder={t.namePlaceholder} required />
          <Field label={t.phoneLabel} name="phone" type="tel" placeholder="010-1234-5678" required />

          {notFound && (
            <p className="rounded-lg bg-amber-500/15 px-4 py-3 text-sm text-amber-700">
              {t.notFound}
            </p>
          )}
          {error && (
            <p className="rounded-lg bg-red-500/15 px-4 py-3 text-sm text-red-600">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-accent py-3.5 font-bold text-on-dark transition-colors hover:bg-accent-strong disabled:opacity-60"
          >
            {loading ? t.searching : t.submit}
          </button>
        </form>
      )}
    </AuthShell>
  );
}
