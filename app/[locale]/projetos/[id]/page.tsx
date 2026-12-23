import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ProjectDemo } from "@/components/demos/ProjectDemo";
import { RepositoryButton } from "@/components/SourceLink";
import { TechList } from "@/components/TechList";
import { projects } from "@/data/projects";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string; id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) return {};
  const title = project.title[locale as Locale];
  const description = project.description[locale as Locale];
  const path = `/projetos/${id}`;
  return {
    title,
    description,
    alternates: { canonical: `/${locale}${path}`, languages: { "pt-BR": `/pt${path}`, en: `/en${path}`, es: `/es${path}` } },
    openGraph: { title, description, url: `/${locale}${path}`, images: [project.image] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { id, ...rest } = await params;
  const locale = rest.locale as Locale;
  setRequestLocale(locale);
  const index = projects.findIndex((p) => p.id === id);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const t = await getTranslations("Projects");
  const rows = [
    [t("status"), project.status],
    [t("before"), project.before],
    [t("after"), project.after],
  ] as const;

  return (
    <article className="container-page py-10 md:py-14">
      <Link href="/#projetos" className="inline-flex items-center gap-2 py-2 text-sm font-medium text-subtle transition-colors hover:text-foreground">
        <ArrowLeft className="size-4" aria-hidden />{t("back")}
      </Link>

      <header className="mt-6 grid gap-x-16 gap-y-8 lg:grid-cols-2">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">{project.title[locale]}</h1>
          <p className="mt-4 max-w-prose text-lg leading-relaxed text-subtle">{(project.details ?? project.description)[locale]}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <TechList items={project.technologies} />
          </div>
          <div className="mt-6">
            <RepositoryButton url={project.githubUrl} />
          </div>
        </div>
        <dl className="self-start">
          {rows.map(([label, value]) => value && (
            <div key={label} className="grid gap-1 border-b py-4 first:pt-1 last:border-0 sm:grid-cols-[140px_1fr]">
              <dt className="text-subtle">{label}</dt>
              <dd className="font-medium">{value[locale]}</dd>
            </div>
          ))}
        </dl>
      </header>

      {project.features && (
        <section className="mt-12 border-t pt-10">
          <h2 className="text-xl font-semibold tracking-tight">{t("features")}</h2>
          <ul className="mt-6 grid gap-x-16 gap-y-4 md:grid-cols-2">
            {project.features[locale].map((feature) => (
              <li key={feature} className="flex gap-3 leading-relaxed"><Check className="mt-1 size-[18px] shrink-0 text-accent-text" aria-hidden />{feature}</li>
            ))}
          </ul>
        </section>
      )}

      {project.story && (
        <section className="mt-12 border-t pt-10">
          <h2 className="text-xl font-semibold tracking-tight">{t("howIBuilt")}</h2>
          <div className="mt-6 grid gap-x-12 gap-y-8 md:grid-cols-3">
            {project.story[locale].map(({ title, text }) => (
              <div key={title}>
                <h3 className="font-semibold text-accent-text">{title}</h3>
                <p className="mt-2 leading-relaxed text-subtle">{text}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="mt-12 border-t pt-10">
        <h2 className="text-xl font-semibold tracking-tight">{t("demo")}</h2>
        <p className="mb-7 mt-1 text-subtle">{t("demoText")}</p>
        <ProjectDemo id={project.id} />
        {project.note && <p className="mt-5 text-sm text-subtle">{project.note[locale]}</p>}
      </section>

      <Link href={`/projetos/${next.id}`} className="group mt-16 flex items-center justify-between gap-6 border-t pt-8">
        <span>
          <span className="block text-sm text-subtle">{t("next")}</span>
          <span className="mt-1 block text-xl font-semibold tracking-tight">{next.title[locale]}</span>
        </span>
        <ArrowRight className="size-6 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden />
      </Link>
    </article>
  );
}
