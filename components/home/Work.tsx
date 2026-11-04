import { profile } from "@/content/profile";
import { SectionLabel, sectionTitle } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/links";
import { ProductRail } from "./ProductRail";
import { RepoRail } from "./RepoRail";

export function Work() {
  return (
    <section id="work" className="bg-navy py-10 lg:py-[clamp(56px,7vw,104px)]">
      <div className="shell">
        <SectionLabel>Selected work</SectionLabel>
        <h2 className={`${sectionTitle} mb-5 lg:mb-[clamp(32px,4vw,56px)] lg:max-w-[18ch]`}>
          Three products in real users&apos; hands.
        </h2>
        <ProductRail />

        <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 lg:mt-[clamp(48px,5vw,72px)]">
          <h3 className="text-[22px] leading-7 font-normal tracking-[-0.025em] lg:text-[clamp(1.5rem,2.2vw,2rem)] lg:leading-[1.15] lg:tracking-[-0.03em]">
            More on GitHub
          </h3>
          <TextLink href={profile.contact.github} external className="inline-flex min-h-11 items-center text-sm">
            @{profile.contact.githubHandle}
          </TextLink>
        </div>
        <div className="mt-1.5">
          <RepoRail />
        </div>
      </div>
    </section>
  );
}
