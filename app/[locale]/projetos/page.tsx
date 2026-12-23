import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import type { Locale } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "Projects" });
  return {
    title: t("title"),
    description: t("subtitle"),
    alternates: { canonical: `/${locale}/projetos`, languages: { "pt-BR": "/pt/projetos", en: "/en/projetos", es: "/es/projetos" } },
  };
}

function AllProjects() {
  const t = useTranslations("Projects");
  return (
    <section className="container-page py-16 md:py-24">
      <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">{t("title")}</h1>
      <p className="mt-3 text-lg text-subtle">{t("subtitle")}</p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => <ProjectCard key={project.id} project={project} heading="h2" priority={i < 2} />)}
      </div>
    </section>
  );
}

export default async function ProjectsPage({ params }: Props) {
  setRequestLocale((await params).locale as Locale);
  return <AllProjects />;
}
