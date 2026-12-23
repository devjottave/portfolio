import { CodeXml, Database } from "lucide-react";
import { useTranslations } from "next-intl";
import { skills, type Skill } from "@/data/skills";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { SectionTitle } from "./SectionTitle";

function SkillIcon({ icon }: { icon: Skill["icon"] }) {
  if (icon === "database") return <Database className="size-8" strokeWidth={1.75} aria-hidden />;
  if (icon === "code") return <CodeXml className="size-8" strokeWidth={1.75} aria-hidden />;
  return <Icon name={icon} className="size-8" />;
}

export function Skills() {
  const t = useTranslations("Skills");
  return (
    <section id="habilidades" className="container-page py-20 md:py-28">
      <Reveal className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
        <SectionTitle title={t("title")} heading={t("heading")} />
        <ul className="grid grid-cols-3 gap-x-4 gap-y-10 sm:grid-cols-4 lg:grid-cols-6 lg:border-l lg:pl-12">
          {skills.map(({ name, icon, color }) => (
            <li key={name} className="flex flex-col items-center gap-3 text-center text-sm font-medium">
              <span style={color ? { color } : undefined}><SkillIcon icon={icon} /></span>
              {name}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
