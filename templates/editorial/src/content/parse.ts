/**
 * Checks for content that is edited in the CMS (/admin/) and stored as JSON in
 * clinics/<clinic>/. TypeScript can't check data that changes after the code is
 * written, so these helpers check each value while the site builds and stop the build
 * with the file and field to fix, instead of publishing a broken page.
 */

export type Json = Record<string, unknown>;

function fail(where: string, expected: string): never {
  throw new Error(`Content error in ${where}: expected ${expected}.`);
}

export function obj(value: unknown, where: string): Json {
  if (typeof value !== "object" || value === null || Array.isArray(value)) fail(where, "an object");
  return value as Json;
}

/** Any non-empty text. */
export function text(value: unknown, where: string): string {
  if (typeof value !== "string" || !value.trim()) fail(where, "some text");
  return value;
}

export function str(o: Json, key: string, where: string): string {
  return text(o[key], `${where}.${key}`);
}

/** Optional text: missing or empty becomes undefined. */
export function optStr(o: Json, key: string, where: string): string | undefined {
  const value = o[key];
  if (value === undefined || value === null || value === "") return undefined;
  return text(value, `${where}.${key}`);
}

/** Text matching a pattern, such as a date or a time. */
export function matching(o: Json, key: string, where: string, pattern: RegExp, expected: string): string {
  const value = o[key];
  if (typeof value !== "string" || !pattern.test(value)) fail(`${where}.${key}`, expected);
  return value;
}

/** Checkboxes the CMS leaves out when they were never ticked count as false. */
export function bool(o: Json, key: string, where: string): boolean {
  const value = o[key];
  if (value === undefined || value === null) return false;
  if (typeof value !== "boolean") fail(`${where}.${key}`, "true or false");
  return value;
}

export function num(o: Json, key: string, where: string): number {
  const value = o[key];
  if (typeof value !== "number" || !Number.isFinite(value)) fail(`${where}.${key}`, "a number");
  return value;
}

export function oneOf<T extends string>(o: Json, key: string, where: string, allowed: readonly T[]): T {
  const value = o[key];
  if (typeof value !== "string" || !(allowed as readonly string[]).includes(value)) {
    fail(`${where}.${key}`, `one of: ${allowed.join(", ")}`);
  }
  return value as T;
}

/** A list of items. An optional list that is missing counts as empty. */
export function list<T>(
  o: Json,
  key: string,
  where: string,
  item: (value: unknown, where: string) => T,
  { optional = false } = {}
): T[] {
  const value = o[key];
  if ((value === undefined || value === null) && optional) return [];
  if (!Array.isArray(value)) fail(`${where}.${key}`, "a list");
  return value.map((entry, i) => item(entry, `${where}.${key}[${i}]`));
}

export function textList(o: Json, key: string, where: string, { optional = false } = {}): string[] {
  return list(o, key, where, text, { optional });
}

/** Makes sure every item in a list has a different id. */
export function uniqueIds<T extends { id: string }>(items: T[], where: string): T[] {
  const seen = new Set<string>();
  for (const { id } of items) {
    if (seen.has(id)) fail(where, `a different id for each entry ("${id}" is used twice)`);
    seen.add(id);
  }
  return items;
}

export const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
export const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;
