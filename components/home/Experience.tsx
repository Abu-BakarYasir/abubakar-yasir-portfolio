import { experience } from "@/content/profile";
import { Collapsible } from "@/components/ui/Collapsible";
import { SectionLabel, sectionTitle } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/links";

export function Experience() {
  return (
    <section id="experience" className="on-cream bg-cream pb-10 text-navy lg:pb-[clamp(56px,7vw,104px)]">
      <div className="shell">
        <div className="border-t border-navy/24 pt-7 lg:pt-[clamp(40px,5vw,72px)]">
          <SectionLabel>Experience</SectionLabel>
          <h2 className={sectionTitle}>{experience.title}</h2>
          <p className="mt-2 mb-3 text-[15px] leading-[22px] text-ink-muted lg:hidden">
            {experience.role} · {experience.city}
          </p>

          <div className="lg:mt-10 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:items-start lg:gap-[clamp(40px,6vw,96px)]">
            <div
              className="hidden rounded-2xl bg-navy p-4 text-cream lg:block"
              style={{ "--focus-ring": "var(--color-coral)" } as React.CSSProperties}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <span className="text-[15px] leading-5 font-medium">{experience.role}</span>
                <TextLink href={experience.link} external className="text-[13px] leading-5">
                  {experience.company}
                </TextLink>
              </div>
              <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-end gap-2">
                <div>
                  <div className="text-xs leading-4">Since</div>
                  <div className="text-xl leading-6 tracking-[-0.02em]">{experience.from}</div>
                </div>
                <span className="mb-0.5 rounded-full bg-cream/16 px-2.5 py-0.5 text-xs leading-[18px] font-medium">
                  {experience.city}
                </span>
                <div className="text-right">
                  <div className="text-xs leading-4">Until</div>
                  <div className="text-xl leading-6 tracking-[-0.02em]">{experience.to}</div>
                </div>
              </div>
            </div>

            <div>
              <Collapsible collapsedHeight={96}>
                <ul className="leading-6 text-ink">
                  {experience.points.map((point, i) => (
                    <li
                      key={point}
                      className={i === 0 ? "pb-3 lg:pb-4" : "border-t border-navy/16 py-3 last:pb-0 lg:py-4"}
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </Collapsible>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
