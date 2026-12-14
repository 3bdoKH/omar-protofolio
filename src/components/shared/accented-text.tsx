import { Fragment } from "react";

import { parseAccents } from "@/lib/split-text";

type AccentedTextProps = {
  /** Copy with *accent* markers. */
  text: string;
  /** "italic": serif italic (lime on ink); "marker": highlighter band (paper). */
  variant?: "italic" | "marker";
};

export function AccentedText({ text, variant = "italic" }: AccentedTextProps) {
  return (
    <>
      {parseAccents(text).map((segment, index) => {
        if (!segment.accent) return <Fragment key={index}>{segment.text}</Fragment>;
        return variant === "marker" ? (
          <mark key={index} className="marker">
            {segment.text}
          </mark>
        ) : (
          <em key={index} className="accent-italic">
            {segment.text}
          </em>
        );
      })}
    </>
  );
}
