import clsx from "clsx";

/** Merge conditional class names. A lightweight stand-in for the
 * shadcn `cn()` helper (normally clsx + tailwind-merge). */
export function cn(...inputs) {
  return clsx(inputs);
}
