import type { Category, Course } from "./types";

export interface ValidationError {
  path: string;
  message: string;
}

export type ParseResult =
  { ok: true; data: Course[] } | { ok: false; error: ValidationError };

function describe(value: unknown): string {
  if (value === null) return "null";
  if (value === undefined) return "поле отсутствует";
  if (Array.isArray(value)) return "массив";
  if (typeof value === "string") return `строка "${value}"`;
  if (typeof value === "object") return "объект";
  return `${typeof value} ${String(value)}`;
}

const isCategory = (v: unknown): v is Category =>
  v === "frontend" || v === "fullstack" || v === "quality";
const isNonEmptyString = (v: unknown): v is string =>
  typeof v === "string" && v.trim() !== "";
const isIntFrom = (v: unknown, min: number): v is number =>
  typeof v === "number" && Number.isInteger(v) && v >= min;

export function parseCourses(input: unknown): ParseResult {
  const fail = (path: string, message: string): ParseResult => ({
    ok: false,
    error: { path, message },
  });

  if (!Array.isArray(input))
    return fail("$", `ожидался массив, получено: ${describe(input)}`);

  const data: Course[] = [];
  const seenIds = new Set<string>();
  for (const [index, item] of input.entries()) {
    const at = `$[${index}]`;
    if (typeof item !== "object" || item === null || Array.isArray(item)) {
      return fail(at, `ожидался объект курса, получено: ${describe(item)}`);
    }

    const id: unknown = "id" in item ? item.id : undefined;
    const title: unknown = "title" in item ? item.title : undefined;
    const category: unknown = "category" in item ? item.category : undefined;
    const seats: unknown = "seats" in item ? item.seats : undefined;
    const version: unknown = "version" in item ? item.version : undefined;

    if (!isNonEmptyString(id))
      return fail(
        `${at}.id`,
        `id — непустая строка, получено: ${describe(id)}`,
      );
    if (seenIds.has(id))
      return fail(`${at}.id`, `id "${id}" уже встречался выше`);
    seenIds.add(id);
    if (!isNonEmptyString(title))
      return fail(
        `${at}.title`,
        `title — непустая строка, получено: ${describe(title)}`,
      );
    if (!isCategory(category)) {
      return fail(
        `${at}.category`,
        `category — frontend/fullstack/quality, получено: ${describe(category)}`,
      );
    }
    if (!isIntFrom(seats, 0))
      return fail(
        `${at}.seats`,
        `seats — целое от 0, получено: ${describe(seats)}`,
      );
    if (!isIntFrom(version, 1))
      return fail(
        `${at}.version`,
        `version — целое от 1, получено: ${describe(version)}`,
      );

    data.push({ id, title, category, seats, version });
  }
  return { ok: true, data };
}
