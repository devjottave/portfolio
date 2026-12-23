import type { IconName } from "./icons";

export type Skill = { name: string; icon: IconName | "database" | "code"; color: string | null };

export const skills: Skill[] = [
  { name: "HTML", icon: "html", color: "#E34F26" },
  { name: "CSS", icon: "css", color: "#8257F5" },
  { name: "JavaScript", icon: "javascript", color: "#E8B90C" },
  { name: "TypeScript", icon: "typescript", color: "#3178C6" },
  { name: "React", icon: "react", color: "#17A8CC" },
  { name: "Next.js", icon: "nextjs", color: null },
  { name: "SQL", icon: "database", color: "#5B8DEF" },
  { name: "Supabase", icon: "supabase", color: "#2FB67C" },
  { name: "Git", icon: "git", color: "#F05032" },
  { name: "C#", icon: "code", color: "#9B5FC0" },
  { name: "Unity", icon: "unity", color: null },
  { name: "Three.js", icon: "threejs", color: null },
];
