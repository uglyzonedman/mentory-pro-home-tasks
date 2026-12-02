import type { Course } from "./types";

export type CoursePreview = Pick<Course, "id" | "title">;

export type CourseEdit = Partial<Pick<Course, "title" | "seats">>;

export function applyEdit(course: Readonly<Course>, edit: CourseEdit): Course {
  return {
    ...course,
    title: edit.title ?? course.title,
    seats: edit.seats ?? course.seats,
  };
}

export function toPreview(course: Readonly<Course>): CoursePreview {
  return { id: course.id, title: course.title };
}
