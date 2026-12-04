export const locales = ["fa", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "fa";

export type Direction = "rtl" | "ltr";

export const localeDirection: Record<Locale, Direction> = {
  fa: "rtl",
  en: "ltr",
};
