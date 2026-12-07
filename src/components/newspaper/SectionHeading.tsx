export function SectionHeading({ children }: { children: string }) {
  return (
    <div className="text-center">
      <h2 className="font-serif text-[length:clamp(13px,3.7cqw,18.5px)] font-medium uppercase tracking-[0.42em] text-ink [margin-right:-0.42em]">
        {children}
      </h2>
      <div className="mx-auto mt-[3cqw] h-px w-[34cqw] bg-ink/70" />
    </div>
  );
}
