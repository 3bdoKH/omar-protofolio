/**
 * Thin reading-progress bar. Driven by a CSS scroll timeline (see
 * globals.css): it runs on the compositor and ships no JavaScript.
 */
export function ScrollProgress() {
  return (
    <div
      aria-hidden="true"
      className="scroll-progress pointer-events-none fixed inset-x-0 top-0 z-60 h-0.5 bg-signal"
    />
  );
}
