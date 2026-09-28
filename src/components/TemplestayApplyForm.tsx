"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useLocale } from "@/lib/i18n/client";
import type { Messages } from "@/lib/i18n/config";

// DB에 저장되는 값(desired_month)은 언어와 무관하게 한글("1월"…, "협의")로 유지하고 표시 문구만 번역
const months = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"];

const messages: Messages<{
  required: string;
  failed: string;
  doneTitle: string;
  doneBody1: string;
  doneBody2: string;
  leaderLabel: string;
  leaderPlaceholder: string;
  teamLabel: string;
  teamPlaceholder: string;
  monthLabel: string;
  monthPlaceholder: string;
  monthNames: string[];
  monthTbd: string;
  phoneLabel: string;
  phoneHelp: string;
  submitting: string;
  submit: string;
}> = {
  ko: {
    required: "모든 항목을 입력해 주세요.",
    failed: "신청에 실패했습니다. 잠시 후 다시 시도해 주세요.",
    doneTitle: "신청이 완료되었습니다!",
    doneBody1: "가이드가 기입해 주신 연락처로 직접 연락드려",
    doneBody2: "자세한 일정과 시간을 맞춰드릴게요. 감사합니다 😊",
    leaderLabel: "작성자 팀 대표 이름",
    leaderPlaceholder: "대표자 이름",
    teamLabel: "같이 오는 팀원 이름",
    teamPlaceholder: "함께 참여하는 팀원의 이름을 적어주세요 (예: 홍길동, 김철수)",
    monthLabel: "원하는 달",
    monthPlaceholder: "달을 선택해 주세요",
    monthNames: months,
    monthTbd: "협의 후 결정",
    phoneLabel: "연락처",
    phoneHelp: "연락처를 남겨주시면 가이드가 자세한 일정과 시간을 맞춰드립니다.",
    submitting: "신청 중…",
    submit: "템플스테이 신청하기",
  },
  en: {
    required: "Please fill in all fields.",
    failed: "Your application couldn't be submitted. Please try again in a moment.",
    doneTitle: "Your application is complete!",
    doneBody1: "A guide will contact you at the number you provided",
    doneBody2: "to arrange the date and time. Thank you 😊",
    leaderLabel: "Team leader's name",
    leaderPlaceholder: "Leader's name",
    teamLabel: "Names of team members joining you",
    teamPlaceholder: "Enter the names of your team members (e.g. John Kim, Jane Lee)",
    monthLabel: "Preferred month",
    monthPlaceholder: "Select a month",
    monthNames: [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December",
    ],
    monthTbd: "To be arranged",
    phoneLabel: "Phone number",
    phoneHelp: "Leave your number and a guide will arrange the date and time with you.",
    submitting: "Submitting…",
    submit: "Apply for Temple Stay",
  },
  zh: {
    required: "请填写所有项目。",
    failed: "报名失败，请稍后再试。",
    doneTitle: "报名成功！",
    doneBody1: "导览员会通过你填写的联系方式直接联系你，",
    doneBody2: "为你安排具体日程和时间。谢谢 😊",
    leaderLabel: "团队代表姓名",
    leaderPlaceholder: "代表姓名",
    teamLabel: "同行团队成员姓名",
    teamPlaceholder: "请填写一同参加的团队成员姓名（例：张三、李四）",
    monthLabel: "希望月份",
    monthPlaceholder: "请选择月份",
    monthNames: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
    monthTbd: "协商后决定",
    phoneLabel: "联系电话",
    phoneHelp: "留下联系方式后，导览员会为你安排具体日程和时间。",
    submitting: "报名中…",
    submit: "报名寺院寄宿",
  },
};

/** 템플스테이 신청 폼 — 로그인 회원 전용 (page에서 인증 확인 후 렌더).
 *  저장은 CNUcare event_attendees (register_templestay RPC)로 들어간다. */
export function TemplestayApplyForm({ email }: { email: string }) {
  const t = messages[useLocale()];
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = new FormData(e.currentTarget);
    const leader_name = String(form.get("leader_name") || "").trim();
    const team_members = String(form.get("team_members") || "").trim();
    const desired_month = String(form.get("desired_month") || "").trim();
    const phone = String(form.get("phone") || "").trim();

    if (!leader_name || !team_members || !desired_month || !phone) {
      setError(t.required);
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.rpc("register_templestay", {
        p_name: leader_name,
        p_phone: phone,
        p_team: team_members,
        p_month: desired_month,
        p_member_email: email,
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
          {t.doneBody2}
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
          {t.leaderLabel} <span className="text-rose-500">*</span>
        </span>
        <input
          name="leader_name"
          required
          placeholder={t.leaderPlaceholder}
          className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted/60 outline-none transition-colors focus:border-accent"
        />
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-foreground/90">
          {t.teamLabel} <span className="text-rose-500">*</span>
        </span>
        <textarea
          name="team_members"
          required
          rows={3}
          placeholder={t.teamPlaceholder}
          className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted/60 outline-none transition-colors focus:border-accent"
        />
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-foreground/90">
          {t.monthLabel} <span className="text-rose-500">*</span>
        </span>
        <select
          name="desired_month"
          required
          defaultValue=""
          className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none transition-colors focus:border-accent"
        >
          <option value="" disabled>
            {t.monthPlaceholder}
          </option>
          {months.map((m, i) => (
            <option key={m} value={m}>
              {t.monthNames[i]}
            </option>
          ))}
          <option value="협의">{t.monthTbd}</option>
        </select>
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
          placeholder="010-0000-0000"
          className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted/60 outline-none transition-colors focus:border-accent"
        />
        <span className="mt-2 block text-xs text-muted">
          {t.phoneHelp}
        </span>
      </label>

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
