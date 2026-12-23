import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { locales } from "@/i18n/routing";
import { siteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/projetos", ...projects.map((p) => `/projetos/${p.id}`)];
  return locales.flatMap((locale) => paths.map((path) => ({ url: `${siteUrl}/${locale}${path}` })));
}
