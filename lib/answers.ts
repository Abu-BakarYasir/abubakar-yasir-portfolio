import type { Question } from "@/content/answers";

export type AnswerToken = {
  text: string;
  /** Set when this token is a citation, to the source number it points at. */
  cite?: number;
};

/**
 * Where answers come from. The UI only knows this signature, so moving to a real
 * model means writing one more of these, one that reads a streaming response
 * from an API route and yields its tokens, and passing that instead. Nothing in
 * the panel or the deck has to change.
 */
export type AnswerSource = (question: Question, signal: AbortSignal) => AsyncIterable<AnswerToken>;

/** Splits "documents [1], a public" into words, keeping citations as their own tokens. */
export function tokenize(answer: string): AnswerToken[] {
  const tokens: AnswerToken[] = [];
  const words = answer.split(" ");
  words.forEach((word, i) => {
    const space = i < words.length - 1 ? " " : "";
    const citation = word.match(/^\[(\d+)\](.*)$/);
    if (citation) {
      tokens.push({ text: `[${citation[1]}]`, cite: Number(citation[1]) });
      if (citation[2] || space) tokens.push({ text: citation[2] + space });
    } else {
      tokens.push({ text: word + space });
    }
  });
  return tokens;
}

function wait(ms: number, signal: AbortSignal) {
  return new Promise<void>((resolve) => {
    if (signal.aborted) return resolve();
    const timer = setTimeout(resolve, ms);
    signal.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        resolve();
      },
      { once: true },
    );
  });
}

/** Streams the written answer at the pace of a model, pausing on citations. */
export const prewrittenAnswers: AnswerSource = async function* (question, signal) {
  const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  for (const token of tokenize(question.answer)) {
    if (!instant) await wait(token.cite ? 240 : 40 + Math.random() * 40, signal);
    if (signal.aborted) return;
    yield token;
  }
};
