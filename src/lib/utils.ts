import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merges conditional class names and resolves Tailwind conflicts (last one wins). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** "1" -> "01", "12" -> "12". Used for section and card numbering. */
export function pad2(value: number) {
  return String(value).padStart(2, "0");
}
