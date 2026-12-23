import { useTranslations } from "next-intl";
import { siteOwner } from "@/data/social-links";
import { CurrentYear } from "./CurrentYear";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  const t = useTranslations("Footer");
  return (
    <footer className="border-t">
      <div className="container-page flex flex-wrap items-center justify-between gap-x-10 gap-y-4 py-8">
        <Logo />
        <p className="order-last w-full text-sm text-subtle sm:order-none sm:mr-auto sm:w-auto">© <CurrentYear /> {siteOwner.fullName}. {t("rights")}</p>
        <nav aria-label={t("social")}><SocialLinks /></nav>
      </div>
    </footer>
  );
}
