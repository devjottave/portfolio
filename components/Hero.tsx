import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { siteOwner } from "@/data/social-links";
import { ButtonLink } from "./Button";
import { HeroShape } from "./HeroShape";

export function Hero() {
  const t = useTranslations("Hero");
  return (
    <section id="inicio" className="relative overflow-hidden border-b bg-soft">
      <HeroShape className="pointer-events-none absolute -right-[300px] top-1/2 w-[620px] -translate-y-1/2 opacity-35 sm:-right-[260px] md:-right-[300px] md:w-[700px] lg:opacity-100 lg:-right-[60px] xl:right-[calc(50%-700px)]" />
      <div className="container-page relative flex min-h-[min(700px,calc(100svh-72px))] items-center py-20">
        <div className="max-w-xl animate-[entrar_.5s_ease-out]">
          <p className="inline-block rounded-full bg-accent-soft px-4 py-1.5 text-[15px] font-medium text-accent-text">{t("greeting")}</p>
          <h1 className="mt-4 text-[clamp(42px,6vw,68px)] font-bold leading-[1.05] tracking-[-.035em]">{siteOwner.firstName}</h1>
          <p className="mt-3 text-[clamp(22px,2.6vw,30px)] font-medium tracking-tight">{t("role")}</p>
          <p className="mt-7 max-w-[42ch] text-lg leading-relaxed text-subtle">{t("description")}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/#projetos">{t("projects")}<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden /></ButtonLink>
            <ButtonLink href="/#contato" variant="outline">{t("contact")}</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
