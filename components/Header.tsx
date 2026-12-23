"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const sections = [
  { id: "inicio", key: "home" },
  { id: "sobre", key: "about" },
  { id: "projetos", key: "projects" },
  { id: "experiencia", key: "experience" },
  { id: "habilidades", key: "skills" },
  { id: "contato", key: "contact" },
] as const;

export function Header() {
  const t = useTranslations("Nav");
  const pathname = usePathname();
  const home = pathname === "/";
  const [current, setCurrent] = useState<string>("inicio");
  const [open, setOpen] = useState(false);
  const active = home ? current : "projetos";

  useEffect(() => {
    if (!home) return;
    let frame = 0;
    const read = () => {
      frame = 0;
      const line = innerHeight * 0.4;
      const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
      const visible = sections
        .map(({ id }) => ({ id, top: document.getElementById(id)?.getBoundingClientRect().top ?? Infinity }))
        .filter(({ top }) => top <= line)
        .sort((a, b) => b.top - a.top)[0];
      setCurrent(atEnd ? "contato" : visible?.id ?? "inicio");
    };
    const schedule = () => { frame ||= requestAnimationFrame(read); };
    schedule();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, [home]);

  useEffect(() => {
    if (!open) return;
    const escape = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const wide = matchMedia("(min-width: 1024px)");
    const close = () => setOpen(false);
    addEventListener("keydown", escape);
    wide.addEventListener("change", close);
    return () => {
      removeEventListener("keydown", escape);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
      <div className="container-page flex h-[72px] items-center gap-2">
        <Logo />
        <nav aria-label={t("label")} className="mx-auto hidden lg:block">
          <ul className="flex gap-7 xl:gap-9">
            {sections.map(({ id, key }) => (
              <li key={id}>
                <Link href={id === "inicio" ? "/" : `/#${id}`} aria-current={active === id ? "location" : undefined} className={cn("relative block py-3 text-[15px] font-medium transition-colors hover:text-accent-text", active === id && "text-accent-text")}>
                  {t(key)}
                  {active === id && <motion.span layoutId="ativo" className="absolute inset-x-0 bottom-1 h-0.5 rounded bg-accent" transition={{ duration: 0.25 }} />}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-1.5 sm:gap-2 lg:ml-0">
          <LanguageSwitcher />
          <ThemeToggle />
          <button type="button" aria-label={open ? t("closeMenu") : t("openMenu")} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)} className="-mr-2 grid size-11 place-items-center lg:hidden">
            {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="menu" aria-label={t("label")} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }} className="absolute inset-x-0 top-full border-b bg-background shadow-xl shadow-black/5 lg:hidden">
            <ul className="container-page py-3">
              {sections.map(({ id, key }) => (
                <li key={id}><Link href={id === "inicio" ? "/" : `/#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? "location" : undefined} className={cn("block border-b py-3.5 text-lg font-medium", active === id && "text-accent-text")}>{t(key)}</Link></li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
