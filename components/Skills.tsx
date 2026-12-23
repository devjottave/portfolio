import { useTranslations } from "next-intl";
import { skillGroups } from "@/data/skills";
import { Reveal } from "./Reveal";
import { SectionTitle } from "./SectionTitle";
import { SkillLogo } from "./SkillLogo";

export function Skills() {
  const t = useTranslations("Skills");
  return (
    <section id="habilidades" className="border-t">
      <div className="container-page py-20 md:py-28">
        <Reveal><SectionTitle title={t("title")} heading={t("heading")} /></Reveal>
        <div className="mt-12 grid gap-x-16 gap-y-12 lg:grid-cols-2">
          {skillGroups.map(({ id, items }) => (
            <Reveal key={id}>
              <h3 className="border-b pb-3 text-lg font-semibold tracking-tight">{t(`groups.${id}`)}</h3>
              <ul className="mt-6 grid grid-cols-3 gap-x-3 gap-y-7 sm:grid-cols-5">
                {items.map((skill) => (
                  <li key={skill.name} className="group flex flex-col items-center gap-3 text-center text-sm font-medium">
                    <span className="grid size-[76px] place-items-center rounded-2xl border bg-surface transition duration-300 group-hover:-translate-y-1 group-hover:border-accent/60">
                      <SkillLogo skill={skill} className="size-10" />
                    </span>
                    {skill.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
