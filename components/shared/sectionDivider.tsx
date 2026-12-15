type SectionDividerProps = {
  title: string;
};

export default function SectionDivider({ title }: SectionDividerProps) {
  return (
    <div className="flex items-center gap-4">
      <span className="h-px flex-1 bg-primary" />

      <span className="text-lg font-bold text-foreground">{title}</span>

      <span className="h-px flex-1 bg-primary" />
    </div>
  );
}
