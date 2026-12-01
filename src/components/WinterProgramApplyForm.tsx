"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useLocale } from "@/lib/i18n/client";
import type { Messages } from "@/lib/i18n/config";

const messages: Messages<{
  required: string;
  privacyRequired: string;
  failed: string;
  doneTitle: string;
  doneBody1: string;
  doneBody2: string;
  nameLabel: string;
  namePlaceholder: string;
  phoneLabel: string;
  phoneHelp: string;
  headcountLabel: string;
  headcountHelp: string;
  messageLabel: string;
  messagePlaceholder: string;
  optional: string;
  requiredTag: string;
  privacyTitle: string;
  privacyIntro: string;
  privacyItems: [string, string][];
  privacyNote: string;
  privacyAgree: string;
  submitting: string;
  submit: string;
}> = {
  ko: {
    required: "성함, 연락처, 참여 인원을 입력해 주세요.",
    privacyRequired: "개인정보 수집 및 이용에 동의해 주세요.",
    failed: "신청에 실패했습니다. 잠시 후 다시 시도해 주세요.",
    doneTitle: "신청이 완료되었습니다!",
    doneBody1: "남겨주신 연락처로",
    doneBody2: "프로그램 안내를 보내드릴게요. 감사합니다 😊",
    nameLabel: "신청자 성함",
    namePlaceholder: "성함",
    phoneLabel: "연락처",
    phoneHelp: "프로그램 안내를 받을 수 있는 연락처를 입력해 주세요.",
    headcountLabel: "참여 인원",
    headcountHelp: "신청자 본인을 포함한 전체 인원을 입력해 주세요.",
    messageLabel: "기타 문의 및 요청사항",
    messagePlaceholder: "궁금한 점이나 요청사항이 있으면 자유롭게 적어주세요.",
    optional: "선택",
    requiredTag: "필수",
    privacyTitle: "개인정보 수집 및 이용 동의",
    privacyIntro: "프로그램 신청 접수 및 운영 안내를 위해 개인정보를 수집·이용합니다.",
    privacyItems: [
      ["수집 항목", "성함, 연락처, 참여 인원 및 선택 기재사항"],
      ["이용 목적", "신청 접수, 참가자 확인, 프로그램 관련 안내"],
      ["보유 기간", "프로그램 종료 후 1년"],
    ],
    privacyNote:
      "※ 개인정보 제공에 동의하지 않을 수 있으나, 필수정보 수집에 동의하지 않을 경우 신청이 제한됩니다.",
    privacyAgree: "개인정보 수집 및 이용에 동의합니다.",
    submitting: "신청 중…",
    submit: "참가 신청하기",
  },
  en: {
    required: "Please enter your name, phone number and number of participants.",
    privacyRequired: "Please agree to the collection and use of personal information.",
    failed: "Your application couldn't be submitted. Please try again in a moment.",
    doneTitle: "Your application is complete!",
    doneBody1: "We'll send program details",
    doneBody2: "to the number you provided. Thank you 😊",
    nameLabel: "Applicant's name",
    namePlaceholder: "Name",
    phoneLabel: "Phone number",
    phoneHelp: "Enter a number where you can receive program updates.",
    headcountLabel: "Number of participants",
    headcountHelp: "Enter the total number of people, including yourself.",
    messageLabel: "Other questions or requests",
    messagePlaceholder: "Feel free to share any questions or requests.",
    optional: "Optional",
    requiredTag: "Required",
    privacyTitle: "Consent to Collection and Use of Personal Information",
    privacyIntro: "We collect and use personal information to process applications and share program updates.",
    privacyItems: [
      ["Items collected", "Name, phone number, number of participants, and optional details"],
      ["Purpose", "Processing applications, confirming participants, program updates"],
      ["Retention period", "1 year after the program ends"],
    ],
    privacyNote:
      "※ You may decline to provide personal information, but you won't be able to apply without consenting to the required items.",
    privacyAgree: "I agree to the collection and use of personal information.",
    submitting: "Submitting…",
    submit: "Apply Now",
  },
  zh: {
    required: "请填写姓名、联系电话和参加人数。",
    privacyRequired: "请同意个人信息的收集与使用。",
    failed: "报名失败，请稍后再试。",
    doneTitle: "报名成功！",
    doneBody1: "我们会通过你留下的联系方式",
    doneBody2: "发送项目相关通知。谢谢 😊",
    nameLabel: "报名人姓名",
    namePlaceholder: "姓名",
    phoneLabel: "联系电话",
    phoneHelp: "请填写可以接收项目通知的联系电话。",
    headcountLabel: "参加人数",
    headcountHelp: "请填写包括报名人本人在内的总人数。",
    messageLabel: "其他咨询及要求",
    messagePlaceholder: "如有疑问或要求，请自由填写。",
    optional: "选填",
    requiredTag: "必填",
    privacyTitle: "个人信息收集及使用同意",
    privacyIntro: "为受理报名及发送运营通知，我们将收集和使用个人信息。",
    privacyItems: [
      ["收集项目", "姓名、联系电话、参加人数及选填内容"],
      ["使用目的", "受理报名、确认参加者、发送项目相关通知"],
      ["保存期限", "项目结束后 1 年"],
    ],
    privacyNote: "※ 你可以拒绝提供个人信息，但若不同意收集必填信息，将无法报名。",
    privacyAgree: "我同意收集及使用个人信息。",
    submitting: "报名中…",
    submit: "立即报名",
  },
};

const inputClass =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted/60 outline-none transition-colors focus:border-accent";

/** 겨울프로그램 참가 신청 폼 — 비로그인도 신청 가능.
 *  저장은 CNUcare event_attendees (register_winter_program RPC)로 들어간다. */
export function WinterProgramApplyForm({ email }: { email?: string }) {
  const t = messages[useLocale()];
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const headcount = Number(form.get("headcount"));
    const message = String(form.get("message") || "").trim();
    const agreed = form.get("privacy") === "on";

    if (!name || !phone || !Number.isInteger(headcount) || headcount < 1) {
      setError(t.required);
      return;
    }
    if (!agreed) {
      setError(t.privacyRequired);
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.rpc("register_winter_program", {
        p_name: name,
        p_phone: phone,
        p_message: message,
        p_privacy_agreed: agreed,
        p_headcount: headcount,
        p_member_email: email ?? null,
      });
      if (error) throw error;
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.failed);
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-3xl border border-accent/30 bg-accent/5 p-10 text-center">
        <div className="text-5xl">🎉</div>
        <h2 className="mt-4 text-2xl text-foreground">{t.doneTitle}</h2>
        <p className="mt-3 leading-relaxed text-muted">
          {t.doneBody1}
          <br className="hidden sm:block" />
          {" "}{t.doneBody2}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5 rounded-3xl border border-border bg-surface p-7 sm:p-9"
    >
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-foreground/90">
          {t.nameLabel} <span className="text-rose-500">*</span>
        </span>
        <input name="name" required autoComplete="name" placeholder={t.namePlaceholder} className={inputClass} />
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-foreground/90">
          {t.phoneLabel} <span className="text-rose-500">*</span>
        </span>
        <input
          name="phone"
          required
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="010-0000-0000"
          className={inputClass}
        />
        <span className="mt-2 block text-xs text-muted">{t.phoneHelp}</span>
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-foreground/90">
          {t.headcountLabel} <span className="text-rose-500">*</span>
        </span>
        <input
          name="headcount"
          required
          type="number"
          inputMode="numeric"
          min={1}
          step={1}
          defaultValue={1}
          className={inputClass}
        />
        <span className="mt-2 block text-xs text-muted">{t.headcountHelp}</span>
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-foreground/90">
          {t.messageLabel} <span className="text-xs font-normal text-muted">({t.optional})</span>
        </span>
        <textarea name="message" rows={4} placeholder={t.messagePlaceholder} className={inputClass} />
      </label>

      {/* 개인정보 수집 및 이용 동의 */}
      <div className="rounded-2xl border border-border bg-background p-5">
        <p className="text-sm font-bold text-foreground">🔒 {t.privacyTitle}</p>
        <p className="mt-2 text-xs leading-relaxed text-muted">{t.privacyIntro}</p>
        <dl className="mt-3 space-y-1.5 text-xs leading-relaxed">
          {t.privacyItems.map(([k, v]) => (
            <div key={k} className="flex gap-2">
              <dt className="shrink-0 font-semibold text-foreground/80">· {k}:</dt>
              <dd className="text-muted">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-xs leading-relaxed text-muted">{t.privacyNote}</p>
        <label className="mt-4 flex cursor-pointer items-start gap-2.5">
          <input name="privacy" type="checkbox" required className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--color-accent)]" />
          <span className="text-sm font-medium text-foreground">
            {t.privacyAgree} <span className="text-rose-500">({t.requiredTag})</span>
          </span>
        </label>
      </div>

      {error && (
        <p className="rounded-lg bg-rose-500/10 px-4 py-3 text-sm text-rose-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-full bg-accent py-3.5 font-bold text-on-dark transition-colors hover:bg-accent-strong disabled:opacity-60"
      >
        {loading ? t.submitting : t.submit}
      </button>
    </form>
  );
}
