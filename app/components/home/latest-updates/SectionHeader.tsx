interface SectionHeaderProps {
  label: string;
  title: string;
}

export default function SectionHeader({ label, title }: SectionHeaderProps) {
  return (
    <div className="mb-8 md:mb-10">
      <span className="mb-2 inline-block rounded-full bg-green/10 px-3 py-1 typography-caption-sm font-semibold uppercase tracking-widest text-green">
        {label}
      </span>
      <h2 className="typography-display-md text-ink">{title}</h2>
    </div>
  );
}
