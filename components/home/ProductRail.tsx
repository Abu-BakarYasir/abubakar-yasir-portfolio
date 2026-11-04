"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { projects, type Project } from "@/content/projects";
import { TextLink } from "@/components/ui/links";
import { RailDots } from "@/components/ui/RailDots";
import { useSnapRail } from "@/lib/useSnapRail";
import { cn } from "@/lib/utils";

/**
 * The three products. One article per product at every width: a swipe rail with
 * a details flip on small screens, and stacked rows with the frosted panel
 * overlapping the screenshot on desktop.
 */
export function ProductRail() {
  const { index, goTo, railProps } = useSnapRail();
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});

  return (
    <>
      <div
        {...railProps}
        role="group"
        aria-label="Products"
        className="no-scrollbar rail-pad bleed relative flex snap-x snap-mandatory gap-2 overflow-x-auto lg:mx-0 lg:block lg:space-y-[clamp(24px,2.4vw,32px)] lg:overflow-visible lg:px-0"
      >
        {projects.map((project) => (
          <Product
            key={project.slug}
            project={project}
            flipped={!!flipped[project.slug]}
            onFlip={() => setFlipped((f) => ({ ...f, [project.slug]: !f[project.slug] }))}
          />
        ))}
      </div>
      <div className="mt-0.5 flex items-center justify-between lg:hidden">
        <RailDots
          count={projects.length}
          index={index}
          onSelect={goTo}
          label="Choose a product"
          noun="product"
        />
        <span className="text-[13px] leading-[18px] text-cream/84 tabular-nums" aria-live="polite">
          {index + 1} of {projects.length}
        </span>
      </div>
    </>
  );
}

function Highlights({ project, className }: { project: Project; className?: string }) {
  return (
    <ul className={className}>
      {project.highlights.map((highlight) => (
        <li key={highlight} className="border-t border-cream/14 py-1.5 first:border-t-0 sm:py-2 lg:first:border-t">
          {highlight}
        </li>
      ))}
    </ul>
  );
}

function Product({
  project,
  flipped,
  onFlip,
}: {
  project: Project;
  flipped: boolean;
  onFlip: () => void;
}) {
  const caseStudy = `/projects/${project.slug}`;

  return (
    <article
      id={`work-${project.slug}`}
      className="w-[88%] max-w-[440px] flex-none snap-start overflow-hidden rounded-[20px] border border-cream/14 bg-cream/6 lg:grid lg:w-auto lg:max-w-none lg:grid-cols-[minmax(0,1fr)_380px] lg:overflow-visible lg:rounded-none lg:border-0 lg:bg-transparent xl:grid-cols-[minmax(0,1fr)_420px]"
    >
      <div className="relative aspect-[5/4] bg-navy-raised lg:aspect-auto lg:min-h-[440px] lg:overflow-hidden lg:rounded-[20px] lg:border lg:border-cream/14">
        <Link
          href={caseStudy}
          tabIndex={-1}
          aria-hidden
          className={cn(
            "group absolute inset-0 block transition-opacity duration-200",
            flipped && "pointer-events-none opacity-0 lg:pointer-events-auto lg:opacity-100",
          )}
          draggable={false}
        >
          <Image
            src={project.card.src}
            alt={project.card.alt}
            fill
            draggable={false}
            sizes="(max-width: 1023px) 88vw, 70vw"
            className="object-cover transition-transform duration-500 ease-(--ease-soft) group-hover:scale-[1.012]"
            style={{ objectPosition: project.card.position }}
          />
        </Link>
        {/* Small screens: the details swap in over the image, in the same box, so
            the card never changes height and the rail never jumps. */}
        <div
          className={cn(
            "no-scrollbar absolute inset-0 overflow-y-auto px-3.5 py-2 transition-[opacity,visibility] duration-200 lg:hidden",
            flipped ? "visible opacity-100" : "invisible opacity-0",
          )}
        >
          <Highlights project={project} className="text-[13px] leading-[18px] sm:text-sm sm:leading-5" />
        </div>
      </div>

      <div className="relative z-10 px-3.5 pt-3 pb-1.5 lg:-ml-24 lg:self-center lg:rounded-[20px] lg:border lg:border-cream/20 lg:bg-navy/88 lg:p-5 lg:backdrop-blur-[20px]">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-[22px] leading-7 font-normal tracking-[-0.025em] lg:text-[clamp(1.5rem,2.2vw,2rem)] lg:leading-[1.15] lg:tracking-[-0.03em]">
            {project.title}
          </h3>
          <span className="inline-flex flex-none items-center gap-1.5 text-xs leading-[18px] font-medium lg:rounded-full lg:bg-cream/12 lg:px-2.5 lg:py-0.5">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-coral" />
            {project.status}, {project.year}
          </span>
        </div>
        {/* Small screens: the stack takes the tagline's slot on the flip. The slot
            is sized for the longest stack, so the card keeps its height. */}
        <div className="mt-0.5 min-h-[54px] lg:mt-1 lg:mb-3 lg:min-h-0">
          <p className={cn("text-[15px] leading-[22px] text-cream/88", flipped && "hidden lg:block")}>
            {project.tagline}
          </p>
          <p className={cn("text-xs leading-[18px] text-cream/80", flipped ? "lg:hidden" : "hidden")}>
            {project.stack.join(" · ")}
          </p>
        </div>

        <div className="hidden lg:block">
          <Highlights project={project} className="text-sm leading-5" />
          <p className="mt-1 border-t border-cream/14 pt-2 text-xs leading-[18px] text-cream/80">
            {project.stack.join(" · ")}
          </p>
        </div>

        <div className="mt-0.5 flex items-center justify-between gap-2 lg:mt-3 lg:justify-start">
          <button
            type="button"
            onClick={onFlip}
            className="min-h-11 text-sm font-medium underline decoration-current/50 underline-offset-4 transition-[text-decoration-color] duration-200 hover:decoration-coral lg:hidden"
          >
            {flipped ? "Show screen" : "Details"}
          </button>
          <div className="flex flex-row-reverse items-center gap-2.5 lg:flex-row lg:gap-4">
            <Link href={caseStudy} className="group inline-flex min-h-11 items-center rounded-full no-underline">
              <span className="inline-flex min-h-9 items-center rounded-full bg-coral px-3.5 text-sm font-medium text-navy transition-[background-color,transform] duration-200 ease-(--ease-soft) group-hover:bg-coral-bright group-active:scale-[0.98] lg:min-h-11 lg:px-4">
                Case study
                <span className="sr-only">: {project.title}</span>
              </span>
            </Link>
            {project.liveUrl && (
              <TextLink href={project.liveUrl} external className="inline-flex min-h-11 items-center text-sm font-medium">
                Live site
                <span className="sr-only">: {project.title}</span>
              </TextLink>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
