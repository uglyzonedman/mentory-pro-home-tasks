import type { Course } from "./types";

export type CourseDraft = { title: string; seats: string };
export type CourseFormValues = Pick<Course, "title" | "seats">;
export type DraftErrors = Partial<Record<keyof CourseDraft, string>>;

export type DraftResult =
  | { ok: true; values: CourseFormValues }
  | { ok: false; errors: DraftErrors };

export const TITLE_MAX = 80;

export function toDraft(course: Readonly<Course>): CourseDraft {
  return { title: course.title, seats: String(course.seats) };
}

export function validateDraft(draft: CourseDraft): DraftResult {
  const errors: DraftErrors = {};
  const title = draft.title.trim();
  const seatsText = draft.seats.trim();

  if (title.length === 0) {
    errors.title = "Введите название";
  } else if (title.length > TITLE_MAX) {
    errors.title = `Название не длиннее ${TITLE_MAX} символов (сейчас ${title.length})`;
  }

  if (seatsText === "") {
    errors.seats = "Введите количество мест";
  } else if (!/^\d+$/.test(seatsText)) {
    errors.seats = "Места — целое число от 0";
  } else if (!Number.isSafeInteger(Number(seatsText))) {
    errors.seats = "Слишком большое число мест";
  }

  if (errors.title || errors.seats) return { ok: false, errors };
  return { ok: true, values: { title, seats: Number(seatsText) } };
}
