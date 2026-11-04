import Link from "next/link";
import { profile } from "@/content/profile";
import { TextLink } from "@/components/ui/links";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#work", label: "Work" },
  { href: "/#skills", label: "Skills" },
  { href: "/#contact", label: "Contact" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-cream/14 bg-navy">
      <div className="shell pt-5 pb-6 lg:pt-12 lg:pb-8">
        <div className="hidden justify-between gap-24 lg:flex">
          <div className="min-w-0 flex-1">
            <p className="text-[15px] leading-5 font-medium">{profile.name}</p>
            <p className="mt-1 max-w-90 text-sm leading-5 text-cream/84">
              {profile.role}. Building AI products from the retrieval layer up to the interface.
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 text-sm">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="flex min-h-11 items-center no-underline transition-colors duration-200 hover:text-peach"
              >
                {label}
              </Link>
            ))}
            <TextLink href={profile.contact.linkedin} external className="no-underline hover:text-peach">
              LinkedIn
            </TextLink>
            <TextLink href={profile.contact.github} external className="no-underline hover:text-peach">
              GitHub
            </TextLink>
          </nav>
        </div>
        <div className="flex flex-col gap-1 text-[13px] leading-5 text-cream/80 lg:mt-6 lg:flex-row lg:justify-between lg:border-t lg:border-cream/14 lg:pt-4">
          <span>© {new Date().getFullYear()} {profile.name}. All rights reserved</span>
          <span>Lahore, PK · PKT, UTC+5</span>
        </div>
      </div>
    </footer>
  );
}
