import { ArrowUpRight, LockKeyhole } from "lucide-react";
import { useTranslations } from "next-intl";
import { buttonClass } from "./Button";
import { Icon } from "./Icon";

export function SourceLink({ url, title }: { url: string | null; title: string }) {
  const t = useTranslations("Projects");
  if (!url) {
    return <span className="inline-flex items-center gap-1.5 text-sm text-subtle"><LockKeyhole className="size-3.5 shrink-0" aria-hidden />{t("private")}</span>;
  }
  return (
    <a href={url} target="_blank" rel="noreferrer" aria-label={`${t("repository")}: ${title}`} className="relative z-10 inline-flex items-center gap-1.5 py-2 text-sm font-medium hover:text-accent-text">
      <Icon name="github" className="size-4 shrink-0" />{t("repositoryShort")}
    </a>
  );
}

export function RepositoryButton({ url }: { url: string | null }) {
  const t = useTranslations("Projects");
  if (!url) {
    return <span className="inline-flex min-h-12 items-center gap-2.5 rounded-full border bg-muted px-6 text-[15px] font-medium text-subtle"><LockKeyhole className="size-4" aria-hidden />{t("private")}</span>;
  }
  return <a href={url} target="_blank" rel="noreferrer" className={buttonClass("outline")}><Icon name="github" className="size-[18px]" />{t("repository")}<ArrowUpRight className="size-4" aria-hidden /></a>;
}
