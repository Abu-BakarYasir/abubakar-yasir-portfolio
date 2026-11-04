"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Question } from "@/content/answers";
import type { AnswerSource, AnswerToken } from "@/lib/answers";

export type StreamStatus = "idle" | "streaming" | "done";

type Stream = {
  questionId: string | null;
  tokens: AnswerToken[];
  status: StreamStatus;
};

/** Runs one answer at a time. Asking again cancels whatever is still streaming. */
export function useAnswerStream(source: AnswerSource, onToken?: (token: AnswerToken) => void) {
  const [stream, setStream] = useState<Stream>({ questionId: null, tokens: [], status: "idle" });
  const controller = useRef<AbortController | null>(null);

  // Kept in a ref so a new callback from the parent can't restart anything.
  const tokenHandler = useRef(onToken);
  tokenHandler.current = onToken;

  const ask = useCallback(
    async (question: Question) => {
      controller.current?.abort();
      const current = new AbortController();
      controller.current = current;
      setStream({ questionId: question.id, tokens: [], status: "streaming" });

      for await (const token of source(question, current.signal)) {
        if (current.signal.aborted) return;
        setStream((s) => ({ ...s, tokens: [...s.tokens, token] }));
        tokenHandler.current?.(token);
      }
      if (!current.signal.aborted) setStream((s) => ({ ...s, status: "done" }));
    },
    [source],
  );

  const cancel = useCallback(() => {
    controller.current?.abort();
    setStream((s) => (s.status === "streaming" ? { ...s, status: "done" } : s));
  }, []);

  useEffect(() => () => controller.current?.abort(), []);

  return { ...stream, ask, cancel };
}
