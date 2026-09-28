"use client";

import { useState } from "react";
import { Field } from "@/components/ui/Field";
import { useLocale } from "@/lib/i18n/client";
import type { Messages } from "@/lib/i18n/config";

const messages: Messages<{
  sentTitle: string;
  sentDesc: string;
  name: string;
  namePlaceholder: string;
  email: string;
  message: string;
  messagePlaceholder: string;
  submit: string;
}> = {
  ko: {
    sentTitle: "문의가 접수되었습니다",
    sentDesc: "빠른 시일 내에 답변드리겠습니다. 감사합니다.",
    name: "이름",
    namePlaceholder: "홍길동",
    email: "이메일",
    message: "문의 내용",
    messagePlaceholder: "문의하실 내용을 입력해 주세요.",
    submit: "문의 보내기",
  },
  en: {
    sentTitle: "Your message has been received",
    sentDesc: "We'll get back to you as soon as possible. Thank you!",
    name: "Name",
    namePlaceholder: "Jane Doe",
    email: "Email",
    message: "Message",
    messagePlaceholder: "Tell us what you'd like to ask.",
    submit: "Send Message",
  },
  zh: {
    sentTitle: "您的咨询已提交",
    sentDesc: "我们会尽快回复您，谢谢！",
    name: "姓名",
    namePlaceholder: "张三",
    email: "邮箱",
    message: "咨询内容",
    messagePlaceholder: "请输入您想咨询的内容。",
    submit: "发送咨询",
  },
};

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const t = messages[useLocale()];

  if (sent) {
    return (
      <div className="flex h-full min-h-64 flex-col items-center justify-center text-center">
        <div className="text-5xl">✉️</div>
        <h3 className="mt-4 text-2xl text-foreground">{t.sentTitle}</h3>
        <p className="mt-2 text-muted">
          {t.sentDesc}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="space-y-4"
    >
      <Field label={t.name} name="name" placeholder={t.namePlaceholder} required />
      <Field label={t.email} name="email" type="email" placeholder="you@example.com" required />
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-foreground/90">
          {t.message}
        </span>
        <textarea
          name="message"
          rows={5}
          required
          placeholder={t.messagePlaceholder}
          className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted/60 outline-none transition-colors focus:border-accent"
        />
      </label>
      <button
        type="submit"
        className="w-full rounded-full bg-accent py-3.5 font-semibold text-background transition-colors hover:bg-accent-strong"
      >
        {t.submit}
      </button>
    </form>
  );
}
