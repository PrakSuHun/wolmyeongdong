"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Home, Minus, Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Field } from "@/components/ui/Field";
import { useLocale } from "@/lib/i18n/client";
import type { Messages } from "@/lib/i18n/config";

const messages: Messages<{
  nameLabel: string;
  namePlaceholder: string;
  phoneLabel: string;
  phoneNote: string;
  headcountLabel: string;
  headcountNote: string;
  headcountUnit: string;
  companion: (n: number) => string;
  companionNote: string;
  companionNamePlaceholder: string;
  errCompanion: string;
  messageLabel: string;
  messagePlaceholder: string;
  optional: string;
  required: string;
  agree: string;
  agreeDetail: string;
  agreeNote: string;
  errName: string;
  errPhone: string;
  errAgree: string;
  errGeneric: string;
  submitting: string;
  submit: string;
  doneTitle: string;
  honorific: (name: string) => string;
  doneBody: string;
  doneInfo: [string, string][];
  home: string;
}> = {
  ko: {
    nameLabel: "신청자 성함",
    namePlaceholder: "홍길동",
    phoneLabel: "연락처",
    phoneNote: "프로그램 안내를 받을 수 있는 연락처를 입력해 주세요.",
    headcountLabel: "참여 인원",
    headcountNote: "신청자 본인을 포함한 전체 인원이에요.",
    headcountUnit: "명",
    companion: (n) => `참여자 ${n}`,
    companionNote: "함께 오시는 분의 성함과 연락처를 입력해 주세요.",
    companionNamePlaceholder: "성함",
    errCompanion: "함께 오시는 분의 성함과 연락처를 모두 입력해 주세요.",
    messageLabel: "기타 문의 및 요청사항",
    messagePlaceholder: "궁금한 점이나 요청사항을 자유롭게 적어주세요.",
    optional: "(선택)",
    required: "[필수]",
    agree: "개인정보 수집·이용에 동의합니다.",
    agreeDetail:
      "수집 항목: 신청자 및 동반 참여자의 성함·연락처, 참여 인원 및 선택 기재사항 / 목적: 신청 접수, 참가자 확인, 프로그램 관련 안내 / 보유 기간: 프로그램 종료 후 1년",
    agreeNote: "※ 동의하지 않을 수 있으나, 필수정보 수집에 동의하지 않으면 신청이 제한됩니다.",
    errName: "성함을 입력해 주세요.",
    errPhone: "연락처를 정확히 입력해 주세요.",
    errAgree: "개인정보 수집·이용에 동의해 주세요.",
    errGeneric: "신청에 실패했습니다. 잠시 후 다시 시도해 주세요.",
    submitting: "신청 중…",
    submit: "참가 신청하기",
    doneTitle: "신청 완료!",
    honorific: (n) => `${n}님, 신청해 주셔서 감사합니다`,
    doneBody: "남겨주신 연락처로 프로그램 안내를 보내드릴게요.",
    doneInfo: [
      ["일시", "2027년 1월 30일(토)"],
      ["집합", "오후 1시 · 유성온천역 1번 출구"],
      ["참가비", "15,000원"],
    ],
    home: "홈으로",
  },
  en: {
    nameLabel: "Applicant's name",
    namePlaceholder: "Your name",
    phoneLabel: "Phone",
    phoneNote: "Enter a number where you can receive program updates.",
    headcountLabel: "Participants",
    headcountNote: "Total number of people, including yourself.",
    headcountUnit: "",
    companion: (n) => `Participant ${n}`,
    companionNote: "Enter the name and phone number of each person joining you.",
    companionNamePlaceholder: "Name",
    errCompanion: "Please enter the name and phone number of everyone joining you.",
    messageLabel: "Questions or requests",
    messagePlaceholder: "Feel free to share any questions or requests.",
    optional: "(Optional)",
    required: "[Required]",
    agree: "I agree to the collection and use of my personal information.",
    agreeDetail:
      "Items: names and phone numbers of the applicant and companions, number of participants and optional details / Purpose: processing applications, confirming participants, program updates / Retention: 1 year after the program ends",
    agreeNote: "※ You may decline, but you can't apply without consenting to the required items.",
    errName: "Please enter your name.",
    errPhone: "Please enter a valid phone number.",
    errAgree: "Please agree to the collection and use of personal information.",
    errGeneric: "Your application couldn't be submitted. Please try again in a moment.",
    submitting: "Submitting…",
    submit: "Apply Now",
    doneTitle: "You're in!",
    honorific: (n) => `Thank you for applying, ${n}`,
    doneBody: "We'll send program details to the number you provided.",
    doneInfo: [
      ["Date", "Sat, January 30, 2027"],
      ["Meet", "1:00 PM · Yuseong Spa Station, Exit 1"],
      ["Fee", "15,000 KRW"],
    ],
    home: "Home",
  },
  zh: {
    nameLabel: "报名人姓名",
    namePlaceholder: "姓名",
    phoneLabel: "联系电话",
    phoneNote: "请填写可以接收项目通知的联系电话。",
    headcountLabel: "参加人数",
    headcountNote: "包括报名人本人在内的总人数。",
    headcountUnit: "人",
    companion: (n) => `参加者 ${n}`,
    companionNote: "请填写同行人员的姓名和联系电话。",
    companionNamePlaceholder: "姓名",
    errCompanion: "请填写所有同行人员的姓名和联系电话。",
    messageLabel: "其他咨询及要求",
    messagePlaceholder: "如有疑问或要求，请自由填写。",
    optional: "（选填）",
    required: "[必选]",
    agree: "我同意收集和使用个人信息。",
    agreeDetail:
      "收集项目：报名人及同行人员的姓名和联系电话、参加人数及选填内容 / 目的：受理报名、确认参加者、发送项目通知 / 保存期限：项目结束后 1 年",
    agreeNote: "※ 你可以拒绝，但若不同意收集必填信息，将无法报名。",
    errName: "请填写姓名。",
    errPhone: "请正确填写联系电话。",
    errAgree: "请同意收集和使用个人信息。",
    errGeneric: "报名失败，请稍后再试。",
    submitting: "报名中…",
    submit: "立即报名",
    doneTitle: "报名成功！",
    honorific: (n) => `${n}，感谢你的报名`,
    doneBody: "我们会通过你留下的联系方式发送项目通知。",
    doneInfo: [
      ["时间", "2027年1月30日（周六）"],
      ["集合", "下午 1 点 · 儒城温泉站 1 号出口"],
      ["参加费", "15,000 韩元"],
    ],
    home: "返回首页",
  },
};

function formatPhone(value: string) {
  const d = value.replace(/\D/g, "").slice(0, 11);
  if (d.length < 4) return d;
  if (d.length < 8) return `${d.slice(0, 3)}-${d.slice(3)}`;
  return `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}`;
}

const CONFETTI = [
  { c: "bg-sky-300", s: "left-[18%] top-1 h-2.5 w-2.5 rotate-12" },
  { c: "bg-amber-300", s: "left-[10%] top-10 h-2 w-3 -rotate-12" },
  { c: "bg-rose-300", s: "left-[6%] top-20 h-2.5 w-2.5 rotate-45" },
  { c: "bg-sky-200", s: "left-[27%] top-6 h-2 w-2 rotate-45" },
  { c: "bg-indigo-300", s: "left-[15%] top-16 h-2 w-2 rounded-full" },
  { c: "bg-amber-300", s: "right-[18%] top-1 h-2.5 w-2.5 -rotate-12" },
  { c: "bg-sky-300", s: "right-[10%] top-10 h-2 w-3 rotate-12" },
  { c: "bg-rose-300", s: "right-[6%] top-20 h-2.5 w-2.5 rotate-45" },
  { c: "bg-amber-200", s: "right-[27%] top-6 h-2 w-2 rotate-45" },
  { c: "bg-indigo-300", s: "right-[15%] top-16 h-2 w-2 rounded-full" },
];

/** 겨울프로그램 참가 신청 폼 — 비로그인도 신청 가능 (구독 가입 폼과 같은 형식).
 *  저장은 CNUcare event_attendees (register_winter_program RPC)로 들어간다. */
export function WinterProgramApplyForm({ email }: { email?: string }) {
  const router = useRouter();
  const locale = useLocale();
  const t = messages[locale];
  // 외국인용 영어 병기(작게)는 한국어 화면에서만 노출한다.
  const echo = locale === "ko";
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [headcount, setHeadcount] = useState(1);
  // 동반 참여자 (= 참여 인원 - 본인). 인원을 줄였다 늘려도 입력값이 남도록 배열 길이만 맞춘다.
  const [companions, setCompanions] = useState<{ name: string; phone: string }[]>([]);

  function changeHeadcount(next: number) {
    const n = Math.min(50, Math.max(1, next));
    setHeadcount(n);
    setCompanions((prev) =>
      prev.length >= n - 1
        ? prev.slice(0, n - 1)
        : [...prev, ...Array.from({ length: n - 1 - prev.length }, () => ({ name: "", phone: "" }))],
    );
  }

  function updateCompanion(i: number, patch: Partial<{ name: string; phone: string }>) {
    setCompanions((prev) => prev.map((c, j) => (j === i ? { ...c, ...patch } : c)));
  }
  const [agreed, setAgreed] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = new FormData(e.currentTarget);
    const nameVal = String(form.get("name") || "").trim();
    const message = String(form.get("message") || "").trim();

    if (!nameVal) return setError(t.errName);
    if (phone.replace(/\D/g, "").length < 9) return setError(t.errPhone);
    if (companions.some((c) => !c.name.trim() || c.phone.replace(/\D/g, "").length < 9))
      return setError(t.errCompanion);
    if (!agreed) return setError(t.errAgree);

    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.rpc("register_winter_program", {
        p_name: nameVal,
        p_phone: phone,
        p_headcount: headcount,
        p_companions: companions.map((c) => ({ name: c.name.trim(), phone: c.phone })),
        p_message: message,
        p_privacy_agreed: agreed,
        p_member_email: email ?? null,
      });
      if (error) throw error;
      setName(nameVal);
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.errGeneric);
    } finally {
      setLoading(false);
    }
  }

  // 신청 완료 — 헤더·푸터 위를 완전히 덮는 전용 전체화면(fixed inset-0)으로 렌더한다.
  if (done) {
    return (
      <div className="fixed inset-0 z-[60] overflow-y-auto overflow-x-hidden bg-gradient-to-b from-sky-50 via-white to-white">
        <div aria-hidden className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-sky-200/40 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-sky-200/40 blur-3xl" />
        <div className="flex min-h-full items-center justify-center px-4 py-8 sm:px-6 sm:py-12">
          <div className="relative w-full max-w-lg fade-up rounded-3xl border border-sky-100 bg-white/90 p-6 shadow-xl shadow-sky-900/5 backdrop-blur sm:p-12">
            <div className="relative mx-auto flex flex-col items-center text-center">
              {CONFETTI.map((p, i) => (
                <span key={i} aria-hidden className={`absolute rounded-[2px] ${p.c} ${p.s}`} />
              ))}
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-sky-600 shadow-lg shadow-sky-500/30 sm:h-24 sm:w-24">
                <Check strokeWidth={3} className="h-10 w-10 text-white sm:h-12 sm:w-12" />
              </div>
              <h1 className="mt-5 text-3xl font-extrabold text-neutral-900 sm:mt-6 sm:text-5xl">{t.doneTitle}</h1>
              {echo && <p className="mt-1 text-sm font-medium text-neutral-400">Application complete!</p>}
              <p className="mt-2 text-lg font-bold text-sky-600 sm:text-xl">{t.honorific(name)}</p>
              <p className="mt-2 text-sm text-neutral-500">{t.doneBody}</p>
            </div>

            <dl className="mt-7 space-y-2.5 rounded-2xl border border-sky-200 bg-sky-50/60 px-5 py-5 text-sm sm:mt-8">
              {t.doneInfo.map(([k, v]) => (
                <div key={k} className="flex gap-3">
                  <dt className="w-12 shrink-0 font-bold text-neutral-400">{k}</dt>
                  <dd className="font-bold text-neutral-900">{v}</dd>
                </div>
              ))}
            </dl>

            <button
              onClick={() => {
                router.push("/");
                router.refresh();
              }}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full border border-neutral-200 bg-white py-3.5 text-base font-bold text-neutral-900 transition-colors hover:border-sky-400 hover:text-sky-600 sm:mt-7 sm:py-4"
            >
              <Home className="h-5 w-5 text-sky-600" />
              {t.home}
              {echo && <span className="text-xs font-normal text-neutral-400">Home</span>}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <Field
        label={t.nameLabel}
        en={echo ? "Name" : undefined}
        name="name"
        type="text"
        placeholder={t.namePlaceholder}
        required
        autoComplete="name"
      />

      <div>
        <Field
          label={t.phoneLabel}
          en={echo ? "Phone" : undefined}
          name="phone"
          type="tel"
          inputMode="numeric"
          placeholder="010-1234-5678"
          required
          autoComplete="tel"
          value={phone}
          onChange={(e) => setPhone(formatPhone(e.target.value))}
        />
        <p className="mt-1.5 text-xs text-muted/80">{t.phoneNote}</p>
      </div>

      {/* 참여 인원 — 모바일에서 누르기 쉬운 −/+ 스테퍼 */}
      <div>
        <span className="mb-2 flex items-baseline gap-1.5 text-sm font-medium text-foreground/90">
          {t.headcountLabel}
          {echo && <span className="text-xs font-normal text-muted/70">Participants</span>}
        </span>
        <div className="flex items-center rounded-xl border border-border bg-surface">
          <button
            type="button"
            aria-label="-1"
            onClick={() => changeHeadcount(headcount - 1)}
            disabled={headcount <= 1}
            className="flex h-12 w-14 items-center justify-center text-foreground transition-colors disabled:text-muted/40"
          >
            <Minus className="h-5 w-5" />
          </button>
          <span className="flex-1 text-center text-lg font-bold text-foreground">
            {headcount}
            {t.headcountUnit}
          </span>
          <button
            type="button"
            aria-label="+1"
            onClick={() => changeHeadcount(headcount + 1)}
            className="flex h-12 w-14 items-center justify-center text-foreground"
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>
        <p className="mt-1.5 text-xs text-muted/80">{t.headcountNote}</p>

        {/* 동반 참여자 — 인원이 2명 이상이면 본인 제외 인원만큼 성함·연락처 입력 */}
        {companions.length > 0 && (
          <div className="mt-3 space-y-3">
            <p className="text-xs font-medium text-foreground/80">{t.companionNote}</p>
            {companions.map((c, i) => (
              <div key={i} className="rounded-xl border border-border bg-surface/60 p-3.5">
                <p className="mb-2.5 text-sm font-bold text-foreground">{t.companion(i + 2)}</p>
                <div className="space-y-2">
                  <input
                    aria-label={`${t.companion(i + 2)} ${t.nameLabel}`}
                    type="text"
                    autoComplete="off"
                    placeholder={t.companionNamePlaceholder}
                    value={c.name}
                    onChange={(e) => updateCompanion(i, { name: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted/60 outline-none transition-colors focus:border-accent"
                  />
                  <input
                    aria-label={`${t.companion(i + 2)} ${t.phoneLabel}`}
                    type="tel"
                    inputMode="numeric"
                    autoComplete="off"
                    placeholder="010-1234-5678"
                    value={c.phone}
                    onChange={(e) => updateCompanion(i, { phone: formatPhone(e.target.value) })}
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted/60 outline-none transition-colors focus:border-accent"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <label className="block">
        <span className="mb-2 flex items-baseline gap-1.5 text-sm font-medium text-foreground/90">
          {t.messageLabel}
          <span className="text-xs font-normal text-muted/70">{t.optional}</span>
        </span>
        <textarea
          name="message"
          rows={3}
          placeholder={t.messagePlaceholder}
          className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-foreground placeholder:text-muted/60 outline-none transition-colors focus:border-accent"
        />
      </label>

      {/* 개인정보 수집·이용 동의 (필수) */}
      <label className="flex items-start gap-3 rounded-xl border border-border bg-surface px-4 py-3.5 text-sm">
        <input
          type="checkbox"
          name="privacy_agree"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="mt-0.5 h-5 w-5 shrink-0 accent-accent"
        />
        <span className="text-muted">
          <span className="font-semibold text-foreground">{t.required}</span> {t.agree}
          {echo && (
            <span className="text-xs font-normal text-muted/70"> (I agree to the collection and use of my personal information.)</span>
          )}
          <span className="mt-0.5 block text-xs text-muted/80">{t.agreeDetail}</span>
          <span className="mt-0.5 block text-xs text-muted/80">{t.agreeNote}</span>
        </span>
      </label>

      {error && (
        <p className="rounded-lg bg-red-500/15 px-4 py-3 text-sm text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading || !agreed}
        className="w-full rounded-full bg-accent py-3.5 font-bold text-on-dark transition-colors hover:bg-accent-strong disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? t.submitting : t.submit}
        {!loading && echo && <span className="ml-1.5 text-xs font-normal opacity-70">Apply</span>}
      </button>
    </form>
  );
}
