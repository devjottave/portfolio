import { siteOwner } from "@/data/social-links";
import { Link } from "@/i18n/navigation";

export function Logo() {
  return (
    <Link href="/" className="text-xl font-light tracking-tight" aria-label={siteOwner.brand.join("")}>
      {siteOwner.brand[0]}<span className="font-bold">{siteOwner.brand[1]}</span>
    </Link>
  );
}
