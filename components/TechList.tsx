import { skills } from "@/data/skills";
import { SkillLogo } from "./SkillLogo";

export function TechList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => {
        const skill = skills.find(({ name }) => name === item);
        return (
          <li key={item} className="flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-[13px] font-medium dark:bg-white/[.08]">
            {skill && <SkillLogo skill={skill} className="size-3.5" />}{item}
          </li>
        );
      })}
    </ul>
  );
}
