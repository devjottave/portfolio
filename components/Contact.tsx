import { ArrowRight, Mail } from "lucide-react";
import { useTranslations } from "next-intl";
import { siteOwner, socialLinks } from "@/data/social-links";
import { buttonClass } from "./Button";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

export function Contact() {
  const t = useTranslations("Contact");
  const mailto = `mailto:${siteOwner.email}`;
  const item = "flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-background";
  return (
    <section id="contato" className="container-page pb-24 md:pb-32">
      <Reveal className="rounded-3xl border bg-muted p-6 sm:p-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center">
          <span className="grid size-16 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-text"><Mail className="size-7" aria-hidden /></span>
          <div className="flex-1">
            <h2 className="text-2xl font-semibold tracking-tight">{t("title")}</h2>
            <p className="mt-1.5 max-w-[46ch] leading-relaxed text-subtle">{t("description")}</p>
          </div>
          <a href={mailto} className={buttonClass()}>{t("button")}<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden /></a>
        </div>
        <ul className="-mx-3 mt-8 grid gap-1 border-t pt-6 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <li><a href={mailto} className={item}><Mail className="size-5 shrink-0" aria-hidden /><span className="min-w-0"><span className="block text-sm text-subtle">{t("email")}</span><span className="block break-all font-medium">{siteOwner.email}</span></span></a></li>
          {socialLinks.map(({ id, label, handle, url }) => (
            <li key={id}><a href={url} target="_blank" rel="me noreferrer" className={item}><Icon name={id} className="size-5 shrink-0" /><span><span className="block text-sm text-subtle">{label}</span><span className="block font-medium">{handle}</span></span></a></li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
