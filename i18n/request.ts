import { cookies } from "next/headers";
import { getRequestConfig } from "next-intl/server";
import { defaultLocale, Locale, locales } from "./config";

export default getRequestConfig(async () => {
  const cookieStore = await cookies();

  const requestedLocale = cookieStore.get("locale")?.value;

  function isLocale(value: string | undefined): value is Locale {
    return locales.includes(value as Locale);
  }

  const locale = isLocale(requestedLocale) ? requestedLocale : defaultLocale;

  return {
    locale,
    messages: {},
  };
});
