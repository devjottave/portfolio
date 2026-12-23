import type { Skill } from "@/data/skills";
import { cn } from "@/lib/utils";

export function SkillLogo({ skill, className }: { skill: Skill; className?: string }) {
  return (
    <img src={`/icons/${skill.icon}.svg`} alt="" loading="lazy" width={40} height={40} draggable={false} className={cn("object-contain", skill.mono && "dark:invert", className)} />
  );
}
