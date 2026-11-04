"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { skills } from "@/content/profile";
import { SectionLabel, sectionTitle } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";

/** Starts on the group most relevant to the work this site is about. */
const INITIAL_TAB = 1;

export function Skills() {
  const [tab, setTab] = useState(INITIAL_TAB);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number) => {
    setTab(i);
    tabs.current[i]?.focus();
    tabs.current[i]?.scrollIntoView({ inline: "center", block: "nearest" });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = skills.length - 1;
    const moves: Record<string, number> = {
      ArrowRight: tab === last ? 0 : tab + 1,
      ArrowLeft: tab === 0 ? last : tab - 1,
      Home: 0,
      End: last,
    };
    if (event.key in moves) {
      event.preventDefault();
      select(moves[event.key]);
    }
  };

  return (
    <section id="skills" className="on-cream bg-cream py-10 text-navy lg:py-[clamp(56px,7vw,104px)]">
      <div className="shell">
        <SectionLabel>Skills</SectionLabel>
        <h2 className={`${sectionTitle} mb-3 lg:mb-[clamp(32px,4vw,56px)]`}>What it&apos;s all built with.</h2>

        {/* Small screens: one group at a time, so the list never becomes a wall. */}
        <div className="lg:hidden">
          <div
            role="tablist"
            aria-label="Skill groups"
            onKeyDown={onKeyDown}
            className="no-scrollbar rail-pad bleed flex gap-1 overflow-x-auto"
          >
            {skills.map((group, i) => {
              const on = i === tab;
              return (
                <button
                  key={group.group}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`skill-tab-${i}`}
                  aria-selected={on}
                  aria-controls={`skill-panel-${i}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => select(i)}
                  className="group flex min-h-11 flex-none items-center"
                >
                  <span
                    className={cn(
                      "flex h-8 items-center whitespace-nowrap rounded-2xl border px-3 text-sm leading-[18px] font-medium transition-colors duration-200",
                      on
                        ? "border-navy bg-navy text-cream"
                        : "border-navy/24 text-navy group-hover:border-navy/50",
                    )}
                  >
                    {group.group}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="mt-2 min-h-[88px]">
            {skills.map((group, i) => (
              <p
                key={group.group}
                role="tabpanel"
                id={`skill-panel-${i}`}
                aria-labelledby={`skill-tab-${i}`}
                data-active={i === tab}
                className="tab-panel text-[17px] leading-[29px] tracking-[-0.005em]"
              >
                {group.items.join(" · ")}
              </p>
            ))}
          </div>
        </div>

        <div className="hidden grid-cols-3 gap-x-[clamp(32px,4vw,64px)] lg:grid">
          {skills.map((group) => (
            <div key={group.group} className="border-t border-navy/24 pt-4 pb-6">
              <h3 className="text-xl leading-[26px] font-medium tracking-[-0.02em]">{group.group}</h3>
              <p className="mt-1 text-[15px] leading-[22px] text-ink">{group.items.join(" · ")}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
