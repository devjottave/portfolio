import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { projects } from "@/data/projects";
import { Link } from "@/i18n/navigation";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./Reveal";
import { SectionTitle } from "./SectionTitle";

export function Projects() {
  const t = useTranslations("Projects");
  return (
    <section id="projetos" className="container-page py-20 md:py-28">
      <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-5 md:mb-12">
        <SectionTitle title={t("title")} heading={t("subtitle")} />
        <Link href="/projetos" className="group inline-flex items-center gap-2 py-2 text-[15px] font-medium transition-colors hover:text-accent-text">
          {t("all")}<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
      </Reveal>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={i * 0.08} className={project.featured ? undefined : "hidden md:block lg:hidden"}><ProjectCard project={project} /></Reveal>
        ))}
      </div>
    </section>
  );
}
