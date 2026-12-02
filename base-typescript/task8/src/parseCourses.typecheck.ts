import invalidJson from "./invalid-courses.json";
import { parseCourses } from "./parseCourses";
import type { Course } from "./types";

const raw: unknown = invalidJson;

// @ts-expect-error unknown нельзя использовать как Course[] без проверки
export const notChecked: Course[] = raw;

export function checked(): Course[] {
  const result = parseCourses(raw);
  if (!result.ok) return [];
  return result.data;
}

export function wrongAccess() {
  const result = parseCourses(raw);
  // @ts-expect-error data есть только у успешного результата, сначала нужно проверить result.ok
  return result.data;
}
