import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "@/i18n/routing";

const number = "5547984974465";

export async function GET(request: NextRequest) {
  const requested = request.nextUrl.searchParams.get("lang");
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const t = await getTranslations({ locale, namespace: "Contact" });
  return NextResponse.redirect(`https://wa.me/${number}?text=${encodeURIComponent(t("whatsappMessage"))}`);
}
