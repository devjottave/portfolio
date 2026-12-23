import { ArrowRight, Download } from "lucide-react";
import { useTranslations } from "next-intl";
import { siteOwner } from "@/data/social-links";
import { ButtonLink } from "./Button";
import { SkillPuzzle } from "./SkillPuzzle";

export function Hero() {
  const t = useTranslations("Hero");
  return (
    <section id="inicio" className="overflow-hidden border-b bg-soft">
      <div className="container-page grid min-h-[min(740px,calc(100svh-72px))] items-center gap-x-16 gap-y-14 py-16 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)]">
        <div className="animate-[entrar_.5s_ease-out]">
          <p className="text-[clamp(26px,3.4vw,38px)] font-medium leading-tight tracking-tight text-accent-text">{t("greeting")}</p>
          <h1 className="mt-1 text-[clamp(46px,6.4vw,76px)] font-bold leading-[1.05] tracking-[-.035em]">{siteOwner.firstName}</h1>
          <p className="mt-3 text-[clamp(22px,2.6vw,30px)] font-medium tracking-tight">{t("role")}</p>
          <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-subtle">{t("description")}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/#projetos">{t("projects")}<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden /></ButtonLink>
            <ButtonLink href="/#contato" variant="outline">{t("contact")}</ButtonLink>
          </div>
          <a href={siteOwner.resume} download className="mt-5 inline-flex items-center gap-2 py-2 text-[15px] font-medium underline-offset-4 hover:text-accent-text hover:underline"><Download className="size-[18px]" aria-hidden />{t("resume")}</a>
        </div>
        <SkillPuzzle className="w-full max-w-[380px] lg:max-w-none" />
      </div>
    </section>
  );
}
