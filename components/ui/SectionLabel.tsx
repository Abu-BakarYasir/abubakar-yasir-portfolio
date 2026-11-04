export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 flex items-center gap-2 text-sm leading-5 font-medium lg:mb-4">
      <span aria-hidden className="h-2 w-2 rounded-full bg-coral" />
      {children}
    </p>
  );
}

/** The large section heading, sized once so every section matches. */
export const sectionTitle =
  "text-[34px] leading-[36px] font-normal tracking-[-0.04em] lg:text-[clamp(2.25rem,5vw,4.5rem)] lg:leading-[1.04]";
