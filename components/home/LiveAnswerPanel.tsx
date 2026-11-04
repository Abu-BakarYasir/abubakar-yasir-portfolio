"use client";

import { useEffect, useRef, useState } from "react";
import { answerDisclosure, questions, sources } from "@/content/answers";
import { prewrittenAnswers, type AnswerToken } from "@/lib/answers";
import { useAnswerStream } from "@/lib/useAnswerStream";
import { cn } from "@/lib/utils";
import { AnswerText } from "./AnswerText";

/** How long a finished answer stays up before the next question starts. */
const HOLD_MS = 7000;
const START_MS = 700;

/**
 * The desktop panel. It plays through the questions by itself until the visitor
 * picks one, and it never moves anything out from under someone: it waits while
 * the pointer or keyboard focus is inside, and while it is off screen.
 */
export function LiveAnswerPanel({ onToken }: { onToken: (token: AnswerToken) => void }) {
  const { questionId, tokens, status, ask } = useAnswerStream(prewrittenAnswers, onToken);
  const root = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [held, setHeld] = useState(false);
  const [manual, setManual] = useState(false);

  const currentIndex = Math.max(0, questions.findIndex((q) => q.id === questionId));
  const current = questions[currentIndex];

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || status !== "idle") return;
    const timer = setTimeout(() => ask(questions[0]), START_MS);
    return () => clearTimeout(timer);
  }, [ask, inView, status]);

  useEffect(() => {
    if (!inView || status !== "done" || manual || held) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => ask(questions[(currentIndex + 1) % questions.length]), HOLD_MS);
    return () => clearTimeout(timer);
  }, [ask, currentIndex, held, inView, manual, status]);

  const cited = new Set(tokens.filter((t) => t.cite).map((t) => t.cite));

  return (
    <section
      ref={root}
      aria-label="Ask about my work"
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocusCapture={() => setHeld(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHeld(false);
      }}
      className="rounded-[20px] border border-cream/20 bg-navy/74 p-2 backdrop-blur-[20px] backdrop-saturate-[1.3]"
    >
      <div aria-hidden className="mx-auto mb-2 h-[3px] w-8 rounded-full bg-cream/70" />

      <div role="group" aria-label="Questions" className="flex flex-wrap gap-x-1 px-1 pb-1">
        {questions.map((question) => {
          const on = question.id === current.id;
          return (
            <button
              key={question.id}
              type="button"
              aria-pressed={on}
              onClick={() => {
                if (on && status === "streaming") return;
                setManual(true);
                ask(question);
              }}
              className="group flex min-h-11 items-center"
            >
              <span
                className={cn(
                  "flex h-8 items-center whitespace-nowrap rounded-2xl border px-2 text-[13px] leading-[18px] font-medium transition-[background-color,border-color,transform] duration-200 ease-(--ease-soft) group-active:scale-[0.97] xl:px-2.5",
                  on
                    ? "border-cream/34 bg-cream/20"
                    : "border-cream/14 bg-cream/6 group-hover:border-cream/28 group-hover:bg-cream/12",
                )}
              >
                {question.prompt}
              </span>
            </button>
          );
        })}
      </div>

      <div className="min-h-[138px] rounded-xl border border-cream/14 bg-cream/10 p-3">
        <AnswerText
          answer={current.answer}
          tokens={tokens}
          streaming={status === "streaming"}
          announce={manual}
        />
      </div>

      <div className="mt-2 flex flex-col gap-1">
        {sources.map((source) => {
          const lit = cited.has(source.n);
          return (
            <a
              key={source.n}
              href={`#work-${source.slug}`}
              className={cn(
                "flex min-h-11 items-center gap-2 rounded-xl border px-3 text-sm leading-5 no-underline transition-colors duration-200",
                lit
                  ? "border-coral/62 bg-coral/20 hover:bg-coral/28"
                  : "border-cream/12 bg-cream/7 hover:border-cream/24 hover:bg-cream/12",
              )}
            >
              <span
                className={cn(
                  "font-semibold tabular-nums transition-colors duration-200",
                  lit ? "text-citation" : "text-cream/80",
                )}
              >
                [{source.n}]
              </span>
              <span className="font-medium">{source.name}</span>
              <span className="ml-auto text-[13px]">{source.meta}</span>
            </a>
          );
        })}
      </div>

      <p className="mx-1 mt-2 mb-1 text-xs leading-4 text-cream/84">{answerDisclosure}</p>
    </section>
  );
}
