import { socialLinks } from "@/data/social-links";
import { Icon } from "./Icon";

export function SocialLinks() {
  return (
    <ul className="flex gap-1">
      {socialLinks.map(({ id, label, url }) => (
        <li key={id}>
          <a href={url} target="_blank" rel="me noreferrer" aria-label={label} className="grid size-11 place-items-center rounded-full transition-colors hover:bg-muted hover:text-accent-text">
            <Icon name={id} className="size-5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
