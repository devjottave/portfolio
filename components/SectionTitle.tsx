export function SectionTitle({ title, heading }: { title: string; heading: string }) {
  return (
    <div>
      <h2 className="flex items-center gap-3 text-[15px] font-medium text-accent-text"><span className="h-0.5 w-6 rounded bg-accent" aria-hidden />{title}</h2>
      <p className="mt-3 max-w-[18ch] text-balance text-3xl font-semibold leading-[1.15] tracking-tight md:text-[38px]">{heading}</p>
    </div>
  );
}
