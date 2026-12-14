"use client";

import { Fragment, type CSSProperties } from "react";

import { revealWhenInView } from "@/lib/in-view";
import { splitText } from "@/lib/split-text";
import { cn } from "@/lib/utils";

type SplitHeadlineProps = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  /** "chars" splits letters on desktop and falls back to words on small screens. */
  by?: "words" | "chars";
  /**
   * "load": plays on first paint with pure CSS (no JS needed, no flash).
   * "inview": plays once when scrolled into view; headings already on screen
   * when the page loads stay static.
   */
  trigger?: "load" | "inview";
  id?: string;
  className?: string;
};

/** The whole reveal stays inside the motion budget (≤ 800 ms). */
const BUDGET_MS = 800;
const WORD_MS = 620;
const CHAR_MS = 540;

function staggerFor(count: number, unitMs: number) {
  if (count < 2) return 0;
  return Math.min(45, (BUDGET_MS - unitMs) / (count - 1));
}

export function SplitHeadline({
  text,
  as: Tag = "h2",
  by = "words",
  trigger = "inview",
  id,
  className,
}: SplitHeadlineProps) {
  const { words, plain, charCount } = splitText(text);

  const timing = {
    "--split-word-ms": `${WORD_MS}ms`,
    "--split-char-ms": `${CHAR_MS}ms`,
    "--split-word-stagger": `${staggerFor(words.length, WORD_MS).toFixed(1)}ms`,
    "--split-char-stagger": `${staggerFor(charCount, CHAR_MS).toFixed(1)}ms`,
  } as CSSProperties;

  return (
    <Tag
      id={id}
      ref={trigger === "inview" ? revealWhenInView : undefined}
      className={cn("split", className)}
      data-split={by}
      data-state={trigger === "load" ? "play" : undefined}
      style={timing}
    >
      {/* Screen readers get the sentence once, not letter by letter. */}
      <span className="sr-only">{plain}</span>
      <span aria-hidden="true">
        {words.map((word) => (
          <Fragment key={word.index}>
            {word.index > 0 ? " " : null}
            <span className="split-mask">
              <span className="split-word" style={{ "--i": word.index } as CSSProperties}>
                {word.parts.map((part, partIndex) => (
                  <span key={partIndex} className={part.accent ? "split-accent" : undefined}>
                    {by === "chars"
                      ? part.chars.map((char) => (
                          <span
                            key={char.index}
                            className="split-char"
                            style={{ "--i": char.index } as CSSProperties}
                          >
                            {char.char}
                          </span>
                        ))
                      : part.text}
                  </span>
                ))}
              </span>
            </span>
          </Fragment>
        ))}
      </span>
    </Tag>
  );
}
