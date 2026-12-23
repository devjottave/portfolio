import { useLocale, useMessages } from "next-intl";
import type { Locale } from "@/i18n/routing";
import type pt from "@/messages/pt.json";

export function useDemo() {
  const idioma = useLocale() as Locale;
  const t = useMessages().Demos as unknown as (typeof pt)["Demos"];
  return { t, idioma };
}
