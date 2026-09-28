/** 사이트 지원 언어. 선택값은 쿠키(LOCALE_COOKIE)에 저장되고 URL은 그대로 유지된다. */
export const locales = ["ko", "en", "zh"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ko";
export const LOCALE_COOKIE = "lang";

export const localeLabels: Record<Locale, string> = {
  ko: "한국어",
  en: "English",
  zh: "中文",
};

/** <html lang> 값 */
export const htmlLang: Record<Locale, string> = {
  ko: "ko",
  en: "en",
  zh: "zh-CN",
};

export function isLocale(v: unknown): v is Locale {
  return typeof v === "string" && (locales as readonly string[]).includes(v);
}

/** 언어별 문구 묶음 — 파일마다 { ko, en, zh } 형태로 두고 pick 으로 고른다. */
export type Messages<T> = Record<Locale, T>;
