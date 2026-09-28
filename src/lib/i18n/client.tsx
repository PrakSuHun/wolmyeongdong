"use client";

import { createContext, useContext } from "react";
import { defaultLocale, type Locale } from "./config";

const LocaleContext = createContext<Locale>(defaultLocale);

export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

/** 클라이언트 컴포넌트에서 현재 언어를 읽는다. */
export function useLocale(): Locale {
  return useContext(LocaleContext);
}
