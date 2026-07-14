/**
 * Simple class‑name concatenation helper.
 * Accepts any number of strings/falsey values and joins the truthy ones.
 */
export function cn(...args: (string | false | null | undefined)[]): string {
  return args.filter(Boolean).join(' ');
}
