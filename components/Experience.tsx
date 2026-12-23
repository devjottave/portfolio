import { Download } from "lucide-react";
import { useMessages, useTranslations } from "next-intl";
import { siteOwner } from "@/data/social-links";
import type pt from "@/messages/pt.json";
import { buttonClass } from "./Button";
import { Reveal } from "./Reveal";
import { SectionTitle } from "./SectionTitle";

type Entry = { period: string; title: string; place: string; text: string; topics?: string[] };

function Timeline({ entries }: { entries: Entry[] }) {
  return (
    <ol className="border-l">
      {entries.map((entry, i) => (
        <li key={entry.title + entry.period} className="relative pb-10 pl-8 last:pb-0">
          <span aria-hidden className={`absolute -left-[7px] top-1.5 size-[13px] rounded-full border-2 ${i === 0 ? "border-accent bg-accent" : "border-foreground/30 bg-background"}`} />
          <p className="text-[15px] text-subtle">{entry.period}</p>
          <h4 className="mt-1 text-lg font-semibold tracking-tight">{entry.title}</h4>
          <p className="font-medium text-accent-text">{entry.place}</p>
          <p className="mt-2 max-w-[62ch] leading-relaxed text-subtle">{entry.text}</p>
          {entry.topics && (
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {entry.topics.map((topic) => <li key={topic} className="rounded-full bg-muted px-3 py-1 text-[13px] font-medium dark:bg-white/[.08]">{topic}</li>)}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}

export function Experience() {
  const t = useTranslations("Experience");
  const tHero = useTranslations("Hero");
  const { jobs, studies } = useMessages().Experience as unknown as (typeof pt)["Experience"];
  return (
    <section id="experiencia" className="container-page grid gap-x-16 gap-y-12 py-20 md:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
      <Reveal className="self-start lg:sticky lg:top-28">
        <SectionTitle title={t("title")} heading={t("heading")} />
        <a href={siteOwner.resume} download className={buttonClass("outline", "mt-8")}><Download className="size-[18px]" aria-hidden />{tHero("resume")}</a>
      </Reveal>
      <div>
        <Reveal>
          <h3 className="mb-7 text-[22px] font-semibold tracking-tight">{t("work")}</h3>
          <Timeline entries={jobs} />
        </Reveal>
        <Reveal className="mt-16">
          <h3 className="mb-7 text-[22px] font-semibold tracking-tight">{t("education")}</h3>
          <Timeline entries={studies} />
        </Reveal>
      </div>
    </section>
  );
}
