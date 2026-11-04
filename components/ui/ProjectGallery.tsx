"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProjectImage } from "@/content/projects";
import { useAutoplay } from "@/lib/useAutoplay";
import { cn } from "@/lib/utils";

/** These are dense screenshots, and a full-page capture takes a moment to take in. */
const AUTOPLAY_MS = 4000;

/** Slide direction follows navigation: forward enters from the right. */
const slideVariants = {
  enter: (d: number) => ({ opacity: 0, x: d > 0 ? 40 : -40 }),
  center: { opacity: 1, x: 0 },
  exit: (d: number) => ({ opacity: 0, x: d > 0 ? -40 : 40 }),
};

/**
 * Case-study image carousel: the designed cover and the real screenshots in a
 * single stage.
 *
 * Slides are `object-contain` inside a stage sized to the active shot, because the
 * images range from a 16:9 cover to a 1425x2670 full-page capture, and cropping
 * those to one uniform box would hide most of the tall ones.
 */
export function ProjectGallery({ images }: { images: ProjectImage[] }) {
  const count = images.length;
  const [[index, direction], setState] = useState<[number, number]>([0, 0]);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const go = useCallback(
    (next: number, dir: number) => {
      setState([((next % count) + count) % count, dir]);
    },
    [count],
  );

  const prev = useCallback(() => go(index - 1, -1), [go, index]);
  const next = useCallback(() => go(index + 1, 1), [go, index]);

  const { running, available, holdProps, setHeld } = useAutoplay({
    delay: AUTOPLAY_MS,
    resetKey: index,
    enabled: count > 1,
    onAdvance: next,
  });

  // Centre the active thumbnail by scrolling the strip itself. `scrollIntoView`
  // would also scroll the page, yanking the reader down to the gallery on load.
  const mounted = useRef(false);
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    const strip = thumbsRef.current;
    const thumb = strip?.querySelector<HTMLElement>(`[data-thumb="${index}"]`);
    if (!strip || !thumb) return;
    strip.scrollTo({
      left: thumb.offsetLeft - strip.clientWidth / 2 + thumb.clientWidth / 2,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [index, reduceMotion]);

  const active = images[index];
  if (!active) return null;

  // Size the stage to the active shot: wide captures fill it with no dead space,
  // tall ones stay as large as the cap allows.
  const ratio = (active.width ?? 16) / (active.height ?? 9);

  return (
    <div
      className="group/gallery relative"
      role="region"
      aria-roledescription="carousel"
      aria-label="Project images"
      tabIndex={0}
      {...holdProps}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          prev();
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          next();
        }
      }}
    >
      <div className="relative overflow-hidden rounded-[20px] border border-navy/14 bg-cream-raised">
        <div
          className="relative mx-auto max-h-[58vh] min-h-[200px] w-full overflow-hidden sm:max-h-[70vh] sm:min-h-[260px] md:max-h-[78vh]"
          style={{
            aspectRatio: ratio,
            transition: reduceMotion ? undefined : "aspect-ratio 420ms var(--ease-soft)",
          }}
        >
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={active.src}
              custom={direction}
              className="absolute inset-0"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: reduceMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
              drag={count > 1 ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              // A drag can outlast the pointer leaving the stage, so release the
              // autoplay hold explicitly rather than trusting pointerleave.
              onDragStart={() => setHeld(true)}
              onDragEnd={(_, info) => {
                setHeld(false);
                if (info.offset.x < -60) next();
                else if (info.offset.x > 60) prev();
              }}
            >
              <Image
                src={active.src}
                alt={active.alt}
                fill
                sizes="(max-width: 1440px) 100vw, 1312px"
                className="object-contain object-top"
                priority={index === 0}
                draggable={false}
              />
            </motion.div>
          </AnimatePresence>

          {count > 1 && (
            <>
              <Arrow side="left" onClick={prev} />
              <Arrow side="right" onClick={next} />
              {/* Omitted entirely where autoplay never runs (touch, reduced motion):
                  a bar that stays empty forever just looks broken. */}
              {available && (
                <span key={index} className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] overflow-hidden">
                  <span
                    className="autoplay-fill block h-full bg-coral"
                    style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
                    data-paused={!running}
                  />
                </span>
              )}
            </>
          )}
        </div>
      </div>

      <div className="mt-3 flex items-start justify-between gap-4">
        {/* Reserves two lines so the layout doesn't jump between slides. */}
        <p className="min-h-10 text-sm leading-5 text-ink" aria-live="polite">
          {active.caption ?? active.alt}
        </p>
        {count > 1 && (
          <div className="flex flex-none items-center gap-1">
            <span className="mr-1 text-[13px] leading-5 text-ink-muted tabular-nums">
              {index + 1} of {count}
            </span>
            <BarButton label="Previous image" onClick={prev}>
              <ChevronLeft aria-hidden className="h-5 w-5" strokeWidth={1.75} />
            </BarButton>
            <BarButton label="Next image" onClick={next}>
              <ChevronRight aria-hidden className="h-5 w-5" strokeWidth={1.75} />
            </BarButton>
          </div>
        )}
      </div>

      {count > 1 && (
        <div
          ref={thumbsRef}
          className="no-scrollbar relative mt-3 flex snap-x gap-2 overflow-x-auto p-0.5"
        >
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              data-thumb={i}
              onClick={() => go(i, i > index ? 1 : -1)}
              aria-label={`Go to image ${i + 1}: ${img.alt}`}
              aria-current={i === index ? "true" : undefined}
              className={cn(
                "relative h-16 w-24 flex-none snap-start overflow-hidden rounded-lg border bg-cream-raised transition-[border-color,opacity] duration-200",
                i === index ? "border-navy opacity-100" : "border-navy/16 opacity-60 hover:opacity-100",
              )}
            >
              <Image src={img.src} alt="" fill sizes="96px" className="object-cover object-top" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/** Controls beside the caption, so nothing covers a screenshot on a small screen. */
function BarButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid h-11 w-11 place-items-center rounded-full border border-navy/20 transition-[background-color,border-color,transform] duration-200 ease-(--ease-soft) hover:border-navy/40 hover:bg-navy/6 active:scale-95 md:hidden"
    >
      {children}
    </button>
  );
}

function Arrow({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={side === "left" ? "Previous image" : "Next image"}
      className={cn(
        "absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-navy/88 text-cream backdrop-blur-md transition-[background-color,opacity] duration-200 hover:bg-navy md:grid md:opacity-0 md:group-hover/gallery:opacity-100 md:group-focus-within/gallery:opacity-100 md:focus-visible:opacity-100",
        side === "left" ? "left-3" : "right-3",
      )}
    >
      <Icon aria-hidden className="h-5 w-5" strokeWidth={1.75} />
    </button>
  );
}
