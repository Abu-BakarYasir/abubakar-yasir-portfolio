"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { questions } from "@/content/answers";
import { prewrittenAnswers, tokenize, type AnswerToken } from "@/lib/answers";
import { useAnswerStream } from "@/lib/useAnswerStream";
import { useSnapRail } from "@/lib/useSnapRail";
import { cn } from "@/lib/utils";
import { RailDots } from "@/components/ui/RailDots";
import { AnswerText } from "./AnswerText";

const FIRST_START_MS = 800;
const NEXT_START_MS = 180;

/**
 * The small-screen version of Live answer: one question per card. A card streams
 * the first time it is reached, and nothing advances on its own, because a phone
 * has no hover to hold it still while someone reads.
 */
export function AnswerDeck({ onToken }: { onToken: (token: AnswerToken) => void }) {
  const { questionId, tokens, status, ask, cancel } = useAnswerStream(prewrittenAnswers, onToken);
  const { index, goTo, railProps } = useSnapRail();
  const root = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [finished, setFinished] = useState<Record<string, boolean>>({});

  const fullAnswers = useMemo(
    () => Object.fromEntries(questions.map((q) => [q.id, tokenize(q.answer)])),
    [],
  );

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observer.disconnect();
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (status === "done" && questionId) setFinished((f) => ({ ...f, [questionId]: true }));
  }, [questionId, status]);

  useEffect(() => {
    if (!inView) return;
    const question = questions[index];
    if (question.id === questionId) return;

    // Swiped away mid-answer: finish that card now, so coming back to it never
    // shows half a sentence.
    if (questionId && status === "streaming") {
      cancel();
      setFinished((f) => ({ ...f, [questionId]: true }));
    }
    if (finished[question.id]) return;

    const timer = setTimeout(() => ask(question), questionId ? NEXT_START_MS : FIRST_START_MS);
    return () => clearTimeout(timer);
    // Runs when the card changes. `status` and `finished` are read, not watched.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, index]);

  return (
    <div ref={root} className="bleed mt-5 lg:hidden">
      <div
        {...railProps}
        role="group"
        aria-label="Questions and answers"
        className="no-scrollbar rail-pad relative flex snap-x snap-mandatory gap-2 overflow-x-auto"
      >
        {questions.map((question, i) => {
          const streamingHere = question.id === questionId && status === "streaming";
          const shown = finished[question.id]
            ? fullAnswers[question.id]
            : question.id === questionId
              ? tokens
              : [];
          return (
            <article
              key={question.id}
              className={cn(
                "w-[86%] max-w-[420px] flex-none snap-start rounded-[20px] border bg-cream/7 p-3.5 transition-colors duration-200",
                i === index ? "border-cream/30" : "border-cream/12",
              )}
            >
              <h2 className="mb-1.5 text-[13px] leading-[18px] font-medium text-cream/86">
                {question.prompt}
              </h2>
              <AnswerText answer={question.answer} tokens={shown} streaming={streamingHere} />
            </article>
          );
        })}
      </div>
      <div className="shell mt-0.5 flex items-center justify-between gap-3">
        <RailDots
          count={questions.length}
          index={index}
          onSelect={goTo}
          label="Choose a question"
          noun="question"
        />
        <p className="text-right text-xs leading-4 text-cream/80">Swipe for more. No model is running.</p>
      </div>
    </div>
  );
}
