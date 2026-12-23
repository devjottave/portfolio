export type Skill = { name: string; icon: string; mono?: boolean };
export type SkillGroup = { id: "languages" | "web" | "data" | "design"; items: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    items: [
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "C#", icon: "csharp" },
      { name: "Kotlin", icon: "kotlin" },
    ],
  },
  {
    id: "web",
    items: [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs", mono: true },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "Three.js", icon: "threejs", mono: true },
      { name: ".NET", icon: "dotnet" },
      { name: "Android", icon: "android" },
    ],
  },
  {
    id: "data",
    items: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Supabase", icon: "supabase" },
      { name: "Firebase", icon: "firebase" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github", mono: true },
      { name: "Vercel", icon: "vercel", mono: true },
    ],
  },
  {
    id: "design",
    items: [
      { name: "Unity", icon: "unity", mono: true },
      { name: "Photoshop", icon: "photoshop" },
      { name: "Illustrator", icon: "illustrator" },
      { name: "After Effects", icon: "aftereffects" },
    ],
  },
];

export const skills = skillGroups.flatMap((group) => group.items);

const outsidePuzzle = ["Vercel", "After Effects", "GitHub", "Illustrator", "Git", ".NET", "Android"];
export const puzzleSkills = skills.filter(({ name }) => !outsidePuzzle.includes(name));
