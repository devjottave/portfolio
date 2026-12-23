import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/Button";

export default function NotFound() {
  const t = useTranslations("NotFound");
  return (
    <section className="container-page grid min-h-[60vh] content-center justify-items-start gap-4 py-20">
      <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">{t("title")}</h1>
      <p className="mb-3 text-lg text-subtle">{t("text")}</p>
      <ButtonLink href="/">{t("back")}</ButtonLink>
    </section>
  );
}
