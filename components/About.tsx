import { useMessages, useTranslations } from "next-intl";
import type pt from "@/messages/pt.json";
import { Reveal } from "./Reveal";
import { SectionTitle } from "./SectionTitle";

export function About() {
  const t = useTranslations("About");
  const { facts } = useMessages().About as unknown as (typeof pt)["About"];
  return (
    <section id="sobre" className="border-y bg-muted/60">
      <Reveal className="container-page grid gap-x-16 gap-y-8 py-20 md:py-28 lg:grid-cols-2">
        <SectionTitle title={t("title")} heading={t("heading")} />
        <div>
          <p className="text-lg leading-relaxed">{t("text")}</p>
          <dl className="mt-8">
            {facts.map((fact) => (
              <div key={fact.label} className="grid gap-1 border-t py-4 sm:grid-cols-[140px_1fr]">
                <dt className="text-subtle">{fact.label}</dt>
                <dd><span className="font-medium">{fact.value}</span><span className="block text-[15px] text-subtle">{fact.detail}</span></dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </section>
  );
}
