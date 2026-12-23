import { BellRing, Gamepad2, Globe, Smartphone } from "lucide-react";
import { useMessages, useTranslations } from "next-intl";
import type pt from "@/messages/pt.json";
import { Reveal } from "./Reveal";
import { SectionTitle } from "./SectionTitle";

const serviceIcons = [Globe, BellRing, Smartphone, Gamepad2];

export function About() {
  const t = useTranslations("About");
  const { facts, text, services } = useMessages().About as unknown as (typeof pt)["About"];
  return (
    <section id="sobre" className="border-y bg-muted/60">
      <div className="container-page py-20 md:py-28">
        <Reveal className="grid gap-x-16 gap-y-8 lg:grid-cols-2">
          <SectionTitle title={t("title")} heading={t("heading")} />
          <div>
            <div className="space-y-4 text-lg leading-relaxed">{text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
            <dl className="mt-8">
              {facts.map((fact) => (
                <div key={fact.label} className="grid gap-1 border-t py-4 sm:grid-cols-[140px_1fr]">
                  <dt className="text-subtle">{fact.label}</dt>
                  <dd className="font-medium">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
        <Reveal className="mt-14 grid gap-x-10 gap-y-10 border-t pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const ServiceIcon = serviceIcons[i];
            return (
              <div key={service.title}>
                <ServiceIcon className="size-7 text-accent-text" strokeWidth={1.75} aria-hidden />
                <h3 className="mt-4 text-lg font-semibold tracking-tight">{service.title}</h3>
                <p className="mt-2 leading-relaxed text-subtle">{service.text}</p>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
