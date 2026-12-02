import type { Category, Course } from "./types";

export interface ValidationError {
  path: string;
  message: string;
}

export type ParseResult =
  | { ok: true; data: Course[] }
  | { ok: false; error: ValidationError };

function describe(value: unknown): string {
  if (value === null) return "null";
  if (Array.isArray(value)) return "массив";
  if (typeof value === "string") return `строка "${value}"`;
  if (typeof value === "object") return "объект";
  if (value === undefined) return "поле отсутствует";
  return `${typeof value} ${String(value)}`;
}

function isCategory(value: unknown): value is Category {
  return value === "frontend" || value === "fullstack" || value === "quality";
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim() !== "";
}

function isIntFrom(value: unknown, min: number): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= min;
}

export function parseCourses(input: unknown): ParseResult {
  const fail = (path: string, message: string): ParseResult => ({
    ok: false,
    error: { path, message },
  });

  if (!Array.isArray(input)) {
    return fail("$", `ожидался массив курсов, получено: ${describe(input)}`);
  }

  const data: Course[] = [];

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

    if (!isNonEmptyString(id)) {
      return fail(
        `${at}.id`,
        `id должен быть непустой строкой, получено: ${describe(id)}`,
      );
    }
    if (!isNonEmptyString(title)) {
      return fail(
        `${at}.title`,
        `title должен быть непустой строкой, получено: ${describe(title)}`,
      );
    }
    if (!isCategory(category)) {
      return fail(
        `${at}.category`,
        `category должна быть frontend, fullstack или quality, получено: ${describe(category)}`,
      );
    }
    if (!isIntFrom(seats, 0)) {
      return fail(
        `${at}.seats`,
        `seats должно быть целым числом от 0, получено: ${describe(seats)}`,
      );
    }
    if (!isIntFrom(version, 1)) {
      return fail(
        `${at}.version`,
        `version должна быть целым числом от 1, получено: ${describe(version)}`,
      );
    }

    data.push({ id, title, category, seats, version });
  }

  return { ok: true, data };
}
