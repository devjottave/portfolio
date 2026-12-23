export const siteOwner = {
  firstName: "João Victor",
  fullName: "João Victor Peters Rodrigues",
  brand: ["dev", ".jotta"],
  email: "joao_vp_rodrigues@outlook.com",
  resume: "/curriculo/Curriculo_Joao_Victor_Peters_Rodrigues.pdf",
} as const;

export type SocialId = "github" | "linkedin" | "instagram";

export const socialLinks: { id: SocialId; label: string; handle: string; url: string }[] = [
  { id: "github", label: "GitHub", handle: "devjottave", url: "https://github.com/devjottave" },
  { id: "linkedin", label: "LinkedIn", handle: "devjotta", url: "https://www.linkedin.com/in/devjotta" },
  { id: "instagram", label: "Instagram", handle: "@dev.jotta", url: "https://www.instagram.com/dev.jotta" },
];
