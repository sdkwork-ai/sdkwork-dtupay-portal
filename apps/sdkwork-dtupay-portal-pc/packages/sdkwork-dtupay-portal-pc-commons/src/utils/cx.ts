/**
 * Join class names, dropping falsy entries.
 *
 * @param values - Class name candidates.
 * @returns A single space-separated class string.
 */
export function cx(...values: ReadonlyArray<string | false | null | undefined>): string {
  return values.filter((value): value is string => Boolean(value)).join(' ');
}
