"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Long text that collapses on small screens behind "Read more". On desktop it is
 * simply open, and without JavaScript it stays open too (see .collapsible).
 *
 * The open height is measured rather than guessed, so the animation lands exactly
 * on the content instead of pausing at the end of an oversized max-height.
 */
export function Collapsible({
  collapsedHeight,
  children,
  className,
}: {
  collapsedHeight: number;
  children: React.ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [fullHeight, setFullHeight] = useState<number | null>(null);
  const inner = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    const el = inner.current;
    if (!el) return;
    const measure = () => setFullHeight(el.scrollHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div
        id={id}
        data-open={open}
        className={cn("collapsible relative", className)}
        style={
          {
            "--collapsed-h": `${collapsedHeight}px`,
            ...(fullHeight ? { "--full-h": `${fullHeight}px` } : {}),
          } as React.CSSProperties
        }
      >
        <div ref={inner}>{children}</div>
        <div
          aria-hidden
          className="collapsible-fade pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-linear-to-b from-cream/0 to-cream"
        />
      </div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="collapsible-toggle group mt-1 inline-flex min-h-11 items-center gap-1 text-[15px] font-medium lg:hidden"
      >
        <span className="underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-200 group-hover:decoration-coral">
          {open ? "Read less" : "Read more"}
        </span>
        <ChevronDown
          aria-hidden
          className={cn("h-4 w-4 transition-transform duration-200 ease-(--ease-soft)", open && "rotate-180")}
          strokeWidth={2}
        />
      </button>
    </>
  );
}
