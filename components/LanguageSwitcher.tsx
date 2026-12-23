"use client";

import { Check, ChevronDown } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { htmlLang, localeNames, locales, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { Flag } from "./Flag";

export function LanguageSwitcher() {
  const t = useTranslations("Language");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    };
    addEventListener("pointerdown", outside);
    addEventListener("keydown", escape);
    return () => {
      removeEventListener("pointerdown", outside);
      removeEventListener("keydown", escape);
    };
  }, [open]);

  function choose(next: Locale) {
    setOpen(false);
    if (next !== locale) router.replace(pathname, { locale: next, scroll: false });
  }

  return (
    <div ref={root} className="relative">
      <button ref={trigger} type="button" aria-label={`${t("label")}: ${localeNames[locale]}`} aria-expanded={open} aria-controls="idiomas" onClick={() => setOpen(!open)} className="flex h-10 items-center gap-1.5 rounded-full border border-foreground/20 px-2.5 sm:gap-2 sm:px-3 text-sm font-medium transition-colors hover:border-foreground/50">
        <Flag locale={locale} />{locale.toUpperCase()}<ChevronDown className={cn("hidden size-4 min-[380px]:block transition-transform", open && "rotate-180")} aria-hidden />
      </button>
      <ul id="idiomas" hidden={!open} className="absolute right-0 top-12 w-44 rounded-xl border bg-surface p-1.5 shadow-xl shadow-black/10">
        {locales.map((item) => (
          <li key={item}>
            <button type="button" lang={htmlLang[item]} aria-current={item === locale || undefined} onClick={() => choose(item)} className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-medium transition-colors hover:bg-muted">
              <Flag locale={item} />{localeNames[item]}{item === locale && <Check className="ml-auto size-4 text-accent-text" aria-hidden />}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
