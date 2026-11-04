"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Clock, Globe, Layers, Network, Users, type LucideIcon } from "lucide-react";
import { profile } from "@/content/profile";
import type { AnswerToken } from "@/lib/answers";
import { createReeds, type ReedsEngine } from "@/lib/reeds";
import { cn } from "@/lib/utils";
import { ArrowLink, CoralLink } from "@/components/ui/links";
import { AnswerDeck } from "./AnswerDeck";
import { LiveAnswerPanel } from "./LiveAnswerPanel";

const factIcons: Record<(typeof profile.facts)[number]["icon"], LucideIcon> = {
  layers: Layers,
  nodes: Network,
  users: Users,
  clock: Clock,
  globe: Globe,
};

/** Where the current gathers. Desktop leaves the headline on the calm side. */
const DESKTOP_BASE: [number, number] = [0.6, 0.44];
const SMALL_BASE: [number, number] = [0.62, 0.42];

export function Hero() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const reeds = useRef<ReedsEngine | null>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    if (!canvas.current) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const engine = createReeds(canvas.current, {
      base: desktop.matches ? DESKTOP_BASE : SMALL_BASE,
      onFirstFrame: () => setDrawn(true),
    });
    reeds.current = engine;
    const onChange = () => {
      const [x, y] = desktop.matches ? DESKTOP_BASE : SMALL_BASE;
      engine?.setBase(x, y);
    };
    desktop.addEventListener("change", onChange);
    return () => {
      desktop.removeEventListener("change", onChange);
      engine?.destroy();
      reeds.current = null;
    };
  }, []);

  // The light surges as each word of an answer lands, harder on a citation.
  const onToken = useCallback((token: AnswerToken) => {
    reeds.current?.pulse(token.cite ? 0.7 : 0.16);
  }, []);

  return (
    <section aria-label="Introduction" className="relative isolate -mt-[60px] overflow-hidden">
      <div aria-hidden className="reeds-window absolute inset-x-0 top-0 -z-10 h-[340px] lg:inset-0 lg:h-full">
        <div className="reeds-ground absolute inset-0" />
        <div className="reeds-glow absolute top-[6%] left-[32%] h-[88%] w-[56%]" />
        <div className="reeds-ribs absolute inset-0" />
        <canvas
          ref={canvas}
          className={cn(
            "absolute inset-0 block h-full w-full transition-opacity duration-700",
            drawn ? "opacity-100" : "opacity-0",
          )}
        />
        {/* Measured, not eyeballed: these keep the text legible over the brightest
            frame of the current, and leave the right side burning. */}
        <div className="absolute inset-0 hidden bg-linear-to-tr from-navy/88 via-navy/54 via-40% to-navy/0 to-68% lg:block" />
        <div className="absolute inset-x-0 bottom-0 hidden h-[26%] bg-linear-to-t from-navy/64 to-navy/0 lg:block" />
      </div>

      <div className="shell flex flex-col pt-[240px] pb-6 lg:min-h-[clamp(680px,100svh,960px)] lg:pt-[84px] lg:pb-6">
        <div className="flex-1 lg:grid lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12 xl:grid-cols-[minmax(0,1fr)_420px] xl:gap-16">
          <div className="animate-rise lg:self-end">
            <h1 className="text-[44px] leading-[46px] font-normal tracking-[-0.045em] lg:text-[clamp(3.25rem,6.2vw,6rem)] lg:leading-[1.02]">
              {profile.headline}
            </h1>
            <div className="mt-3 lg:mt-5 xl:flex xl:items-center xl:justify-between xl:gap-8">
              <p className="leading-6 lg:max-w-[30rem] lg:text-[15px] lg:leading-[22px] xl:min-w-0 xl:flex-1">
                {profile.intro}
                <span className="hidden lg:inline"> {profile.introMore}</span>
              </p>
              <div className="mt-4 flex flex-none items-center gap-4 xl:mt-0">
                <CoralLink href="#work">View my work</CoralLink>
                <ArrowLink href="#contact">Get in touch</ArrowLink>
              </div>
            </div>
          </div>

          <div className="hidden animate-rise self-start [animation-delay:120ms] lg:block">
            <LiveAnswerPanel onToken={onToken} />
          </div>
        </div>

        <AnswerDeck onToken={onToken} />

        <ul className="mt-6 hidden grid-cols-5 lg:grid xl:mt-10">
          {profile.facts.map((fact, i) => {
            const Icon = factIcons[fact.icon];
            return (
              <li
                key={fact.icon}
                className={cn(
                  "border-t-2 pt-3 pr-4 pb-2",
                  i === 0 ? "border-coral text-coral" : "border-cream/24",
                )}
              >
                <Icon aria-hidden className="h-4 w-4" strokeWidth={1.5} />
                <span className="mt-2 block text-[13px] leading-[18px]">
                  {fact.lines[0]}
                  <br />
                  {fact.lines[1]}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
