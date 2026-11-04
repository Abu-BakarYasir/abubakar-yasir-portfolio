"use client";

import { profile } from "@/content/profile";
import { TextLink } from "@/components/ui/links";
import { useSnapRail } from "@/lib/useSnapRail";

/** The About story as swipe cards. Small screens only. */
export function AboutRail() {
  const { railProps } = useSnapRail();
  const { education } = profile;

  return (
    <div
      {...railProps}
      role="group"
      aria-label="About me"
      className="no-scrollbar rail-pad bleed relative mt-4 flex snap-x snap-mandatory gap-2 overflow-x-auto lg:hidden"
    >
      {profile.aboutCards.map((card) => (
        <article
          key={card.title}
          className="w-[86%] max-w-[420px] flex-none snap-start rounded-[20px] border border-navy/12 bg-cream-raised p-4"
        >
          <h3 className="mb-2 text-[13px] leading-[18px] font-medium text-ink-muted">{card.title}</h3>
          <p className="text-[15px] leading-[23px] text-ink">{card.body}</p>
        </article>
      ))}
      <article
        className="w-[86%] max-w-[420px] flex-none snap-start rounded-[20px] bg-navy p-4 text-cream"
        style={{ "--focus-ring": "var(--color-coral)" } as React.CSSProperties}
      >
        <h3 className="mb-2 text-[13px] leading-[18px] font-medium text-cream/86">Education</h3>
        <p className="text-[19px] leading-6 tracking-[-0.02em]">{education.degree}</p>
        <TextLink href={education.url} external className="-mb-1 inline-flex min-h-11 items-center text-sm leading-5">
          {education.school}
        </TextLink>
        <p className="text-sm leading-5 tabular-nums">
          {education.from} - {education.to} · CGPA {education.gpa}
        </p>
      </article>
    </div>
  );
}
