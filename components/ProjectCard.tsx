import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import type { Project } from "@/data/projects";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { SourceLink } from "./SourceLink";
import { TechList } from "./TechList";

type Props = { project: Project; heading?: "h2" | "h3"; priority?: boolean };

export function ProjectCard({ project, heading: Heading = "h3", priority }: Props) {
  const t = useTranslations("Projects");
  const locale = useLocale() as Locale;
  const title = project.title[locale];
  const label = `${t("view")}: ${title}`;
  const linkClass = "after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none";

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-surface transition duration-300 focus-within:border-accent hover:border-accent/50 hover:shadow-[0_18px_40px_-24px_rgb(60_40_130/.45)]">
      <div className="relative aspect-[16/10] overflow-hidden border-b bg-muted">
        <Image src={project.image} alt={title} fill priority={priority} sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw" className="object-cover transition duration-500 ease-out group-hover:scale-[1.035]" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <Heading className="text-lg font-semibold tracking-tight">{title}</Heading>
        <p className="mb-5 mt-2 leading-relaxed text-subtle">{project.description[locale]}</p>
        <TechList items={project.technologies} />
        <div className="mt-auto flex items-center justify-between gap-4 pt-6">
          <SourceLink url={project.githubUrl} title={title} />
          {project.demoUrl && (
            project.demoUrl.startsWith("/")
              ? <Link href={project.demoUrl} aria-label={label} className={linkClass}><Arrow text={t("view")} /></Link>
              : <a href={project.demoUrl} target="_blank" rel="noreferrer" aria-label={label} className={linkClass}><Arrow text={t("view")} /></a>
          )}
        </div>
      </div>
    </article>
  );
}

function Arrow({ text }: { text: string }) {
  return (
    <span className="flex items-center gap-3 text-sm font-medium">
      {text}
      <span className="grid size-9 place-items-center rounded-full border border-foreground/25 transition duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white"><ArrowRight className="size-4" aria-hidden /></span>
    </span>
  );
}
