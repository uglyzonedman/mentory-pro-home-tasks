import { CourseTable } from "./CourseTable";
import { fixtures } from "./fixtures";
import { parseCourses } from "./parseCourses";

const raw: unknown = fixtures.valid.data;

export function UncheckedTable() {
  return (
    <CourseTable
      // @ts-expect-error unknown нельзя передать в CourseTable без parseCourses
      courses={raw}
      selectedId={null}
      onSelect={() => {}}
    />
  );
}

export function UncheckedResult() {
  const result = parseCourses(raw);
  // @ts-expect-error data есть только у успешного результата, сначала нужно проверить result.ok
  return result.data;
}

export function CheckedTable() {
  const result = parseCourses(raw);
  if (!result.ok) return null;
  return (
    <CourseTable courses={result.data} selectedId={null} onSelect={() => {}} />
  );
}
