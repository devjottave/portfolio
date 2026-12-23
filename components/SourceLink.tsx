import { LockKeyhole } from "lucide-react";
import { useTranslations } from "next-intl";
import { Icon } from "./Icon";

export function SourceLink({ url, title }: { url: string | null; title: string }) {
  const t = useTranslations("Projects");
  if (!url) {
    return <span className="inline-flex items-center gap-1.5 text-sm text-subtle"><LockKeyhole className="size-3.5" aria-hidden />{t("private")}</span>;
  }
  return (
    <a href={url} target="_blank" rel="noreferrer" aria-label={`${t("code")}: ${title}`} className="relative z-10 inline-flex items-center gap-1.5 text-sm font-medium hover:text-accent-text">
      <Icon name="github" className="size-4" />GitHub
    </a>
  );
}
