import type { Locale } from "@/i18n/routing";

const flags = {
  pt: <><path fill="#229E45" d="M0 0h20v14H0z" /><path fill="#F8E509" d="m10 1.800 7.600 5.200-7.600 5.200L2.400 7z" /><circle cx="10" cy="7" r="2.900" fill="#2B49A3" /></>,
  en: <><path fill="#fff" d="M0 0h20v14H0z" /><path stroke="#D22630" strokeWidth="1.100" d="M0 .500h20M0 2.700h20M0 4.900h20M0 7h20M0 9.200h20M0 11.400h20M0 13.500h20" /><path fill="#2B3A78" d="M0 0h9v7.500H0z" /></>,
  es: <><path fill="#C8102E" d="M0 0h20v14H0z" /><path fill="#FFC72C" d="M0 3.500h20v7H0z" /></>,
};

export function Flag({ locale }: { locale: Locale }) {
  return <svg viewBox="0 0 20 14" className="h-3.5 w-5 shrink-0 rounded-[3px]" aria-hidden="true">{flags[locale]}</svg>;
}
