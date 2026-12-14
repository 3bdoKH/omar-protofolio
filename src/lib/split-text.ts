/**
 * Splits copy into words and characters for the SplitHeadline reveal.
 *
 * Copy can mark an accent with asterisks: "the *reliable* APIs". Accents keep
 * their word boundaries, so "*hold up*." stays one visual word with its period.
 * Runs during render (server and client), so it must stay pure.
 */

export type SplitChar = { char: string; index: number };
export type SplitPart = { text: string; accent: boolean; chars: SplitChar[] };
export type SplitWord = { index: number; parts: SplitPart[] };
export type SplitResult = { words: SplitWord[]; plain: string; charCount: number };

const ACCENT_PATTERN = /\*([^*]+)\*/g;

export type AccentSegment = { text: string; accent: boolean };

/** "a *b* c" -> [{a , false}, {b, true}, { c, false}] */
export function parseAccents(input: string): AccentSegment[] {
  const segments: AccentSegment[] = [];
  let cursor = 0;

  for (const match of input.matchAll(ACCENT_PATTERN)) {
    if (match.index > cursor) {
      segments.push({ text: input.slice(cursor, match.index), accent: false });
    }
    segments.push({ text: match[1] ?? "", accent: true });
    cursor = match.index + match[0].length;
  }
  if (cursor < input.length) {
    segments.push({ text: input.slice(cursor), accent: false });
  }
  return segments;
}

/** Removes accent markers: "the *reliable* APIs" -> "the reliable APIs". */
export function stripAccents(input: string): string {
  return input.replace(ACCENT_PATTERN, "$1");
}

export function splitText(input: string): SplitResult {
  const words: SplitWord[] = [];
  let current: SplitWord | undefined;
  let charIndex = 0;

  for (const segment of parseAccents(input)) {
    // Keep whitespace as separate pieces so we know where words end.
    for (const piece of segment.text.split(/(\s+)/)) {
      if (!piece) continue;
      if (/^\s+$/.test(piece)) {
        current = undefined;
        continue;
      }
      if (!current) {
        current = { index: words.length, parts: [] };
        words.push(current);
      }
      current.parts.push({
        text: piece,
        accent: segment.accent,
        chars: Array.from(piece, (char) => ({ char, index: charIndex++ })),
      });
    }
  }

  return { words, plain: stripAccents(input), charCount: charIndex };
}
