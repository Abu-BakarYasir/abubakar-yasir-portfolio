"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FileText, Layers, Mail } from "lucide-react";
import { profile } from "@/content/profile";
import { NewTabNote } from "@/components/ui/links";
import { cn } from "@/lib/utils";

const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlights whichever section crosses a band near the middle of the screen.
  useEffect(() => {
    if (!isHome) {
      setActive(null);
      return;
    }
    const inBand = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) inBand.add(entry.target.id);
          else inBand.delete(entry.target.id);
        }
        setActive(sections.find((s) => inBand.has(s.id))?.id ?? null);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const { id } of sections) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      ref={header}
      className={cn(
        "sticky top-0 z-50 border-b border-cream/10 bg-navy/92 backdrop-blur-md backdrop-saturate-[1.3] transition-[background-color,border-color] duration-300",
        // Over the home hero the desktop header starts clear, so the glass runs
        // to the top of the screen, and frosts once the page moves.
        isHome && !scrolled && "lg:border-transparent lg:bg-transparent lg:backdrop-blur-none",
      )}
    >
      <div className="shell grid h-[59px] grid-cols-[1fr_auto] items-center gap-4 pr-2 lg:grid-cols-[1fr_auto_1fr] lg:pr-[var(--gutter)]">
        <Link
          href="/"
          className="flex min-h-11 w-fit items-center gap-2 text-[15px] font-medium no-underline transition-opacity duration-200 hover:opacity-80"
        >
          <Layers aria-hidden className="h-[18px] w-[18px]" strokeWidth={1.75} />
          <span>{profile.name}</span>
        </Link>

        <nav
          aria-label="Main"
          className="hidden h-[46px] items-center rounded-[23px] border border-cream/18 bg-navy/50 px-1 text-sm backdrop-blur-md lg:flex"
        >
          {sections.map(({ id, label }) => {
            const on = active === id;
            return (
              <Link
                key={id}
                href={`/#${id}`}
                aria-current={on ? "true" : undefined}
                className="group flex h-11 items-center rounded-full px-0.5 no-underline"
              >
                <span
                  className={cn(
                    "flex h-8 items-center gap-1.5 rounded-2xl px-3 transition-colors duration-200",
                    on ? "bg-cream/18" : "group-hover:bg-cream/10",
                  )}
                >
                  {on && <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-coral" />}
                  {label}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center justify-end gap-2 lg:flex">
          <a
            href={`mailto:${profile.contact.email}`}
            aria-label={`Email ${profile.name}`}
            className="grid h-11 w-11 place-items-center rounded-full bg-cream text-navy transition-[background-color,transform] duration-200 ease-(--ease-soft) hover:bg-cream-raised active:scale-95"
          >
            <Mail aria-hidden className="h-4 w-4" strokeWidth={1.75} />
          </a>
          <a
            href={profile.contact.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center gap-2 rounded-full border border-cream/20 bg-navy/50 px-4 text-sm font-medium no-underline backdrop-blur-md transition-colors duration-200 hover:bg-navy-raised"
          >
            <FileText aria-hidden className="h-4 w-4" strokeWidth={1.75} />
            <span>Resume</span>
            <NewTabNote />
          </a>
        </div>

        <button
          ref={menuButton}
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((o) => !o)}
          className="menu-toggle grid h-11 w-11 place-items-center lg:hidden"
        >
          <span aria-hidden className="relative block h-3 w-5">
            <span
              className={cn(
                "absolute inset-x-0 top-0 h-[1.75px] rounded-full bg-current transition-transform duration-200 ease-(--ease-soft)",
                menuOpen && "translate-y-[5px] rotate-45",
              )}
            />
            <span
              className={cn(
                "absolute inset-x-0 bottom-0 h-[1.75px] rounded-full bg-current transition-transform duration-200 ease-(--ease-soft)",
                menuOpen && "-translate-y-[5px] -rotate-45",
              )}
            />
          </span>
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        className={cn(
          "absolute inset-x-2 top-[calc(100%+4px)] rounded-[20px] border border-cream/18 bg-navy-raised p-2 shadow-[0_16px_40px_-16px_rgba(10,16,32,0.7)] transition-[opacity,transform,visibility] duration-200 ease-(--ease-soft) lg:hidden",
          menuOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1.5 opacity-0",
        )}
      >
        {sections.map(({ id, label }) => (
          <Link
            key={id}
            href={`/#${id}`}
            onClick={closeMenu}
            className="flex min-h-12 items-center rounded-xl px-3 text-[17px] no-underline transition-colors duration-150 hover:bg-cream/8"
          >
            {label}
          </Link>
        ))}
        <div className="mt-1 flex gap-2 border-t border-cream/14 pt-2">
          <a
            href={profile.contact.resume}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className="flex min-h-11 flex-1 items-center justify-center rounded-full bg-coral text-[15px] font-medium text-navy no-underline transition-colors duration-200 hover:bg-coral-bright"
          >
            Resume
            <NewTabNote />
          </a>
          <a
            href={`mailto:${profile.contact.email}`}
            onClick={closeMenu}
            className="flex min-h-11 flex-1 items-center justify-center rounded-full border border-cream/24 text-[15px] font-medium no-underline transition-colors duration-200 hover:bg-cream/8"
          >
            Email me
          </a>
        </div>
      </nav>
    </header>
  );
}
