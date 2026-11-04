import { sources } from "@/content/answers";
import type { AnswerToken } from "@/lib/answers";

/**
 * The streaming answer. Two stacked layers: the ghost holds the whole answer so
 * the height never changes, and it is the one screen readers get, while the
 * layer on top shows the words arriving. Citation links in that top layer are for
 * pointers only, since the panel's source list already covers keyboard users.
 *
 * Both layers wrap plainly. With the page's `text-wrap: pretty` the lines would
 * re-break as each word landed, and the text would visibly jump around.
 */
export function AnswerText({
  answer,
  tokens,
  streaming,
  announce,
}: {
  answer: string;
  tokens: AnswerToken[];
  streaming: boolean;
  announce?: boolean;
}) {
  return (
    <div className="relative text-[15px] leading-[22px]">
      <p aria-live={announce ? "polite" : "off"} className="answer-ghost [text-wrap:wrap]">
        {answer}
      </p>
      <p aria-hidden="true" className="absolute inset-x-0 top-0 whitespace-pre-wrap [text-wrap:wrap]">
        {tokens.map((token, i) => {
          const source = token.cite ? sources.find((s) => s.n === token.cite) : undefined;
          return source ? (
            <a
              key={i}
              href={`#work-${source.slug}`}
              tabIndex={-1}
              className="font-semibold text-citation no-underline hover:underline hover:underline-offset-2"
            >
              {token.text}
            </a>
          ) : (
            <span key={i}>{token.text}</span>
          );
        })}
        {streaming && <span className="answer-caret" />}
      </p>
    </div>
  );
}
