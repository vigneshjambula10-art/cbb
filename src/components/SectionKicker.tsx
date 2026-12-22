interface SectionKickerProps {
  index: string;
  children: string;
}

export function SectionKicker({index, children}: SectionKickerProps) {
  return (
    <div className="reveal mb-8 flex items-center gap-4 font-mono text-xs tracking-[0.18em] text-[#FFC400]">
      <span className="tabular-nums">{index}.</span>
      <span aria-hidden="true" className="h-px w-10 bg-[#FFC400]/60" />
      <span className="text-neutral-300">{children}</span>
    </div>
  );
}
