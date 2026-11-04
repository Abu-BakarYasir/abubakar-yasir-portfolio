"use client";

import { ArrowUpRight } from "lucide-react";
import { openSource } from "@/content/projects";
import { NewTabNote } from "@/components/ui/links";
import { useSnapRail } from "@/lib/useSnapRail";

/** Open-source repos: a swipe rail on small screens, a grid on desktop. */
export function RepoRail() {
  const { railProps } = useSnapRail();

  return (
    <div
      {...railProps}
      role="group"
      aria-label="Open-source projects"
      className="no-scrollbar rail-pad bleed relative flex snap-x snap-proximity gap-2 overflow-x-auto lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0"
    >
      {openSource.map((repo) => (
        <a
          key={repo.name}
          href={repo.url}
          target="_blank"
          rel="noopener noreferrer"
          draggable={false}
          className="group w-60 flex-none snap-start rounded-[14px] border border-cream/14 bg-cream/6 p-3.5 no-underline transition-colors duration-200 hover:border-cream/28 hover:bg-cream/10 lg:w-auto lg:rounded-xl lg:p-4"
        >
          <span className="flex items-start justify-between gap-3">
            <span className="text-[15px] leading-5 font-medium">{repo.title}</span>
            <ArrowUpRight
              aria-hidden
              className="h-4 w-4 flex-none text-cream/60 transition-[color,transform] duration-200 ease-(--ease-soft) group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-coral"
              strokeWidth={1.75}
            />
          </span>
          <span className="mt-1 block text-sm leading-5 text-cream/86">{repo.summary}</span>
          <span className="mt-2 hidden text-xs leading-4 text-cream/78 lg:block">
            {repo.name} · {repo.lang}
          </span>
          <NewTabNote />
        </a>
      ))}
    </div>
  );
}
