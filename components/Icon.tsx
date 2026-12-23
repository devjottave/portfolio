import { icons, type IconName } from "@/data/icons";

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true"><path d={icons[name]} /></svg>;
}
