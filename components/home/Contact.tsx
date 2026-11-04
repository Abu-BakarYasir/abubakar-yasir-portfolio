import { profile } from "@/content/profile";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CoralLink, TextLink } from "@/components/ui/links";

const label = "text-[13px] text-cream/80 lg:block lg:text-xs lg:leading-4 lg:text-cream";
const value = "lg:block lg:text-[19px] lg:leading-6 lg:tracking-[-0.02em]";
const row =
  "flex min-h-12 items-center justify-between border-b border-cream/14 no-underline transition-colors duration-200 hover:bg-cream/4 lg:block lg:min-h-0 lg:rounded-xl lg:border lg:border-cream/14 lg:bg-cream/12 lg:p-3 lg:hover:bg-cream/18";

export function Contact() {
  const { contact } = profile;

  return (
    <section id="contact" className="relative isolate overflow-hidden bg-navy">
      <div aria-hidden className="reeds-ground absolute inset-0 -z-10 hidden lg:block">
        <div className="reeds-glow reeds-drift absolute top-0 left-[44%] h-full w-[56%]" />
        <div className="reeds-ribs absolute inset-0" />
        <div className="absolute inset-0 bg-linear-to-r from-navy/72 via-navy/34 via-44% to-navy/0 to-66%" />
      </div>

      <div className="shell flex flex-col gap-4 pt-10 pb-8 lg:flex-row lg:items-end lg:gap-[clamp(32px,4.4vw,64px)] lg:py-[clamp(56px,7vw,104px)]">
        <div className="min-w-0 lg:flex-1">
          <SectionLabel>Contact</SectionLabel>
          <h2 className="text-[34px] leading-[36px] font-normal tracking-[-0.04em] lg:text-[clamp(2.25rem,5.6vw,5rem)] lg:leading-[1.02] lg:tracking-[-0.045em]">
            Available for remote work.
          </h2>
          <p className="mt-3 max-w-xl leading-6 lg:mt-5 lg:text-[clamp(1.0625rem,1rem+0.25vw,1.1875rem)] lg:leading-normal">
            {profile.bestFit}
          </p>
          <div className="mt-5 flex flex-col gap-1 lg:mt-6 lg:flex-row lg:items-center lg:gap-4">
            <CoralLink href={`mailto:${contact.email}`} className="min-h-12 text-base lg:min-h-11 lg:text-[15px]">
              Start a conversation
            </CoralLink>
            <div className="flex justify-center gap-5 lg:contents">
              <TextLink href={contact.resume} external className="inline-flex min-h-11 items-center text-[15px] font-medium">
                Resume
              </TextLink>
              <TextLink href={contact.resumeVisual} external className="inline-flex min-h-11 items-center text-[15px]">
                Visual version
              </TextLink>
            </div>
          </div>
        </div>

        <div
          role="group"
          aria-label="Contact details"
          className="border-t border-cream/14 text-[15px] lg:w-[400px] lg:flex-none lg:rounded-[20px] lg:border lg:border-cream/20 lg:bg-navy/62 lg:p-2 lg:backdrop-blur-[20px] lg:backdrop-saturate-[1.3]"
        >
          <div aria-hidden className="mx-auto mb-2 hidden h-[3px] w-8 rounded-full bg-cream/70 lg:block" />
          <div className="lg:flex lg:flex-col lg:gap-2">
            <a href={`mailto:${contact.email}`} className={row}>
              <span className={label}>Email</span>
              <span className={`${value} [overflow-wrap:anywhere]`}>{contact.email}</span>
            </a>
            <a href={`tel:${contact.phoneHref}`} className={row}>
              <span className={label}>Phone</span>
              <span className={`${value} tabular-nums`}>{contact.phone}</span>
            </a>
            <div className="flex min-h-12 items-center justify-between border-b border-cream/14 lg:hidden">
              <span className={label}>Elsewhere</span>
              <span className="flex gap-4">
                <TextLink href={contact.linkedin} external className="inline-flex min-h-11 items-center">
                  LinkedIn
                </TextLink>
                <TextLink href={contact.github} external className="inline-flex min-h-11 items-center">
                  GitHub
                </TextLink>
              </span>
            </div>
            <div className="hidden grid-cols-[1fr_auto_1fr] items-end gap-2 rounded-xl border border-cream/14 bg-cream/12 p-3 lg:grid">
              <div>
                <div className="text-xs leading-4">Based in</div>
                <div className="text-[19px] leading-6 tracking-[-0.02em]">Lahore</div>
              </div>
              <span className="mb-0.5 rounded-full bg-cream/16 px-2.5 py-0.5 text-xs leading-[18px] font-medium">
                UTC+5
              </span>
              <div className="text-right">
                <div className="text-xs leading-4">Overlaps</div>
                <div className="text-[19px] leading-6 tracking-[-0.02em]">US, Europe</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
