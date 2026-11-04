import { profile } from "@/content/profile";
import { SectionLabel, sectionTitle } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/links";
import { cn } from "@/lib/utils";
import { AboutRail } from "./AboutRail";

export function About() {
  const { education } = profile;

  return (
    <section id="about" className="on-cream bg-cream pt-10 pb-8 text-navy lg:py-[clamp(56px,7vw,104px)]">
      <div className="shell">
        <SectionLabel>About</SectionLabel>
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-[clamp(40px,6vw,96px)]">
          <h2 className={sectionTitle}>{profile.aboutTitle}</h2>
          <div className="hidden text-[clamp(1.0625rem,1rem+0.25vw,1.1875rem)] leading-[1.55] text-ink lg:block">
            {profile.about.map((paragraph) => (
              <p key={paragraph} className="mb-5 last:mb-0">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <AboutRail />

        <div className="mt-5 lg:mt-[clamp(40px,5vw,72px)] lg:grid lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-start lg:gap-16">
          <dl className="grid grid-cols-3 gap-3 lg:gap-0">
            {profile.stats.map((stat) => (
              <div
                key={stat.value}
                className={cn(
                  "flex flex-col-reverse justify-end pt-3 lg:pt-4 lg:pr-4",
                  "lead" in stat ? "border-t-2 border-coral lg:pt-[15px]" : "border-t border-navy/24",
                )}
              >
                <dt className="mt-0.5 text-[13px] leading-[18px] text-ink-muted lg:mt-2 lg:text-sm lg:leading-5">
                  <span className="lg:hidden">{stat.short}</span>
                  <span className="hidden lg:inline">{stat.label}</span>
                </dt>
                <dd className="text-[32px] leading-9 tracking-[-0.04em] tabular-nums lg:text-[clamp(2.5rem,5vw,4.5rem)] lg:leading-none">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-0 hidden rounded-2xl bg-navy p-4 text-cream lg:block" style={{ "--focus-ring": "var(--color-coral)" } as React.CSSProperties}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <span className="text-[15px] leading-5 font-medium">{education.degree}</span>
              <span className="text-[13px] leading-5 tabular-nums">CGPA {education.gpa}</span>
            </div>
            <TextLink href={education.url} external className="mt-0.5 block text-[13px] leading-5">
              {education.school}
            </TextLink>
            <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-end gap-2">
              <div>
                <div className="text-xs leading-4">From</div>
                <div className="text-xl leading-6 tracking-[-0.02em]">{education.from}</div>
              </div>
              <span className="mb-0.5 rounded-full bg-cream/16 px-2.5 py-0.5 text-xs leading-[18px] font-medium">
                {education.city}
              </span>
              <div className="text-right">
                <div className="text-xs leading-4">To</div>
                <div className="text-xl leading-6 tracking-[-0.02em]">{education.to}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
