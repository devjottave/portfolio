import { getTranslations } from "next-intl/server";
import { ImageResponse } from "next/og";
import { siteOwner } from "@/data/social-links";
import { routing, type Locale } from "@/i18n/routing";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "dev.jotta";
export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export default async function OpenGraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "Hero" });
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#111114", color: "#f5f5f7" }}>
      <div style={{ fontSize: 34, color: "#a98cfa" }}>dev.jotta</div>
      <div style={{ fontSize: 104, marginTop: 24, letterSpacing: -4 }}>{siteOwner.firstName}</div>
      <div style={{ fontSize: 46, marginTop: 12, color: "#a1a1aa" }}>{t("role")}</div>
    </div>,
    size,
  );
}
