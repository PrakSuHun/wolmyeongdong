"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Check, Globe } from "lucide-react";
import { useLocale } from "@/lib/i18n/client";
import { LOCALE_COOKIE, localeLabels, locales, type Locale } from "@/lib/i18n/config";

function saveLocale(l: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
}

/** 상단 언어 선택 — 지구본 버튼을 누르면 한국어/English/中文 목록이 뜨고 현재 언어에 체크 표시 */
export function LanguageSwitcher({
  solid,
  variant = "dropdown",
}: {
  solid: boolean;
  variant?: "dropdown" | "inline";
}) {
  const locale = useLocale();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  function choose(next: Locale) {
    setOpen(false);
    if (next === locale) return;
    saveLocale(next);
    startTransition(() => router.refresh());
  }

  if (variant === "inline") {
    return (
      <div className="flex gap-2" aria-busy={pending}>
        {locales.map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => choose(l)}
            aria-pressed={l === locale}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-full border py-2 text-sm font-medium transition-colors ${
              l === locale
                ? "border-accent bg-accent/10 text-accent"
                : "border-border text-muted hover:text-foreground"
            }`}
          >
            {l === locale && <Check className="h-4 w-4" />}
            {localeLabels[l]}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Language"
        className={`flex h-10 items-center gap-1.5 rounded-full border px-3 text-sm font-medium transition-colors ${
          solid
            ? "border-border text-muted hover:text-foreground"
            : "border-white/30 text-white hover:bg-white/15"
        } ${pending ? "opacity-60" : ""}`}
      >
        <Globe className="h-4 w-4" />
        <span>{localeLabels[locale]}</span>
      </button>
      {open && (
        <ul
          role="listbox"
          className="absolute right-0 top-full mt-2 w-40 overflow-hidden rounded-xl border border-border bg-background py-1 shadow-lg"
        >
          {locales.map((l) => (
            <li key={l}>
              <button
                type="button"
                role="option"
                aria-selected={l === locale}
                onClick={() => choose(l)}
                className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors hover:bg-surface ${
                  l === locale ? "font-semibold text-foreground" : "text-muted"
                }`}
              >
                {localeLabels[l]}
                {l === locale && <Check className="h-4 w-4 text-accent" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
