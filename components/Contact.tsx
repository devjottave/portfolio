import { Check, Mail } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { socialLinks } from "@/data/social-links";
import { buttonClass } from "./Button";
import { EmailButton } from "./EmailButton";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

export function Contact() {
  const t = useTranslations("Contact");
  const whatsapp = `/whatsapp?lang=${useLocale()}`;
  const links = [
    { id: "whatsapp", label: "WhatsApp", handle: t("whatsappShort"), url: whatsapp },
    ...socialLinks,
  ] as const;
  const item = "flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-background";
  return (
    <section id="contato" className="container-page pb-24 md:pb-32">
      <Reveal className="rounded-3xl border bg-muted p-6 sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-10">
          <div className="flex-1">
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{t("title")}</h2>
            <p className="mt-2 max-w-[46ch] leading-relaxed text-subtle">{t("description")}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={whatsapp} target="_blank" rel="noreferrer" className={buttonClass()}><Icon name="whatsapp" className="size-5" />{t("whatsapp")}</a>
            <EmailButton className={buttonClass("outline")} copied={<><Check className="size-[18px]" aria-hidden />{t("emailCopied")}</>}><Mail className="size-[18px]" aria-hidden />{t("button")}</EmailButton>
          </div>
        </div>
        <ul className="-mx-3 mt-8 grid gap-1 border-t pt-6 sm:grid-cols-2 lg:flex lg:justify-between">
          <li><EmailButton className={`${item} w-full text-left`} copied={<><Mail className="size-5 shrink-0" aria-hidden /><span><span className="block text-sm text-subtle">{t("email")}</span><span className="block whitespace-nowrap font-medium">{t("emailCopied")}</span></span></>}><Mail className="size-5 shrink-0" aria-hidden /><span><span className="block text-sm text-subtle">{t("email")}</span><span className="block whitespace-nowrap font-medium">{t("whatsappShort")}</span></span></EmailButton></li>
          {links.map(({ id, label, handle, url }) => (
            <li key={id}><a href={url} target="_blank" rel="me noreferrer" className={item}><Icon name={id} className="size-5 shrink-0" /><span><span className="block text-sm text-subtle">{label}</span><span className="block whitespace-nowrap font-medium">{handle}</span></span></a></li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
