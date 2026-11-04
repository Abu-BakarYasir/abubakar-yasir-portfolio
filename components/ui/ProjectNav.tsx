import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Project } from "@/content/projects";

/**
 * End-of-case-study navigation: the next project as large type with its screen
 * beside it, and a quiet way back. Pure CSS hover, so it stays server-rendered.
 */
export function ProjectNav({ prev, next }: { prev: Project; next: Project }) {
  return (
    <nav aria-label="More projects" className="bg-navy py-10 lg:py-[clamp(56px,6vw,88px)]">
      <div className="shell">
        <Link
          href={`/projects/${next.slug}`}
          className="group grid overflow-hidden rounded-[20px] border border-cream/14 bg-cream/6 no-underline transition-[background-color,border-color] duration-200 hover:border-cream/28 hover:bg-cream/10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]"
        >
          <div className="flex flex-col justify-between gap-6 p-5 lg:p-8">
            <span className="text-sm leading-5 text-cream/84">Next project</span>
            <span>
              <span className="block text-[34px] leading-[36px] tracking-[-0.04em] lg:text-[clamp(2.25rem,4vw,3.5rem)] lg:leading-[1.04]">
                {next.title}
              </span>
              <span className="mt-2 block text-[15px] leading-[22px] text-cream/88">{next.tagline}</span>
              <span className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-coral px-4 text-sm font-medium text-navy transition-colors duration-200 group-hover:bg-coral-bright">
                View case study
                <ArrowRight
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-200 ease-(--ease-soft) group-hover:translate-x-0.5"
                  strokeWidth={2}
                />
              </span>
            </span>
          </div>
          <div className="relative hidden min-h-[240px] bg-navy-raised md:block">
            <Image
              src={next.card.src}
              alt=""
              fill
              sizes="50vw"
              className="object-cover"
              style={{ objectPosition: next.card.position }}
            />
          </div>
        </Link>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-x-6 text-sm">
          <Link
            href={`/projects/${prev.slug}`}
            className="group inline-flex min-h-11 min-w-0 items-center gap-1.5 no-underline transition-colors duration-200 hover:text-peach"
          >
            <ArrowLeft
              aria-hidden
              className="h-4 w-4 flex-none transition-transform duration-200 ease-(--ease-soft) group-hover:-translate-x-0.5"
              strokeWidth={1.75}
            />
            <span>Previous: {prev.title}</span>
          </Link>
          <Link
            href="/#work"
            className="inline-flex min-h-11 items-center no-underline transition-colors duration-200 hover:text-peach"
          >
            All work
          </Link>
        </div>
      </div>
    </nav>
  );
}
