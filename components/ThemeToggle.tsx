"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const noop = () => () => {};

export function ThemeToggle() {
  const t = useTranslations("Theme");
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const dark = mounted && resolvedTheme === "dark";
  return (
    <button type="button" aria-label={dark ? t("light") : t("dark")} onClick={() => setTheme(dark ? "light" : "dark")} className="relative flex h-10 w-[72px] shrink-0 items-center justify-around rounded-full border border-foreground/20 px-1 transition-colors hover:border-foreground/50">
      <span className="absolute left-1 top-1 size-[30px] rounded-full bg-foreground/10 transition-transform duration-200 dark:translate-x-8" aria-hidden />
      <Sun className="relative size-4" aria-hidden />
      <Moon className="relative size-4" aria-hidden />
    </button>
  );
}
