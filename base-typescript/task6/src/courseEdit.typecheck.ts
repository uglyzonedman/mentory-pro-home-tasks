import { applyEdit, type CourseEdit, type CoursePreview } from "./courseEdit";
import { courses } from "./consts/courses";
import type { Course } from "./types";

const course: Readonly<Course> = courses[0];

// ✅ разрешено
export const ok1 = applyEdit(course, { title: "Новое название" });
export const ok2 = applyEdit(course, { seats: 0 });
export const ok3 = applyEdit(course, { title: "X", seats: 3 });
export const ok4 = applyEdit(course, {});

// ❌ запрещено
// @ts-expect-error id нельзя менять через edit
export const bad1 = applyEdit(course, { id: "hacked" });

// @ts-expect-error version нельзя менять через edit
export const bad2 = applyEdit(course, { version: 2 });

// @ts-expect-error category не входит в CourseEdit
export const bad3 = applyEdit(course, { category: "quality" });

// @ts-expect-error seats должен быть number
export const bad4: CourseEdit = { seats: "5" };

export function previewChecks(preview: CoursePreview) {
  // @ts-expect-error в CoursePreview нет поля seats
  return preview.seats;
}

export function readonlyChecks(c: Readonly<Course>) {
  // @ts-expect-error вход Readonly, менять его нельзя
  c.title = "мутация";
}
