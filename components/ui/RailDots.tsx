import { cn } from "@/lib/utils";

/** Rail position marks. Small to look at, a full 44px tall to tap. */
export function RailDots({
  count,
  index,
  onSelect,
  label,
  noun,
}: {
  count: number;
  index: number;
  onSelect: (i: number) => void;
  label: string;
  noun: string;
}) {
  return (
    <div role="group" aria-label={label} className="flex">
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          aria-label={`Show ${noun} ${i + 1} of ${count}`}
          aria-current={i === index ? "true" : undefined}
          onClick={() => onSelect(i)}
          className="group grid h-11 w-8 place-items-center"
        >
          <span
            className={cn(
              "block h-1 rounded-full transition-[width,background-color] duration-200 ease-(--ease-soft)",
              i === index ? "w-6 bg-coral" : "w-2 bg-cream/32 group-hover:bg-cream/60",
            )}
          />
        </button>
      ))}
    </div>
  );
}
