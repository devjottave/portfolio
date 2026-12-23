export function TechList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => <li key={item} className="rounded-full bg-muted px-3 dark:bg-white/[.08] py-1 text-[13px] font-medium">{item}</li>)}
    </ul>
  );
}
