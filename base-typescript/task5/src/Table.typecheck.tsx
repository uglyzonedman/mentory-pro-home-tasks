import { Table, type Column } from "./Table";
import type { Course } from "./types";
import type { CourseRequest } from "./requests";
import { courses } from "./consts/courses";

export const wrongCourseColumn: Column<Course> = {
  id: "status",
  title: "Статус",
  // @ts-expect-error у Course нет поля status
  render: (row) => row.status,
};

export const wrongRequestColumn: Column<CourseRequest> = {
  id: "title",
  title: "Название",
  // @ts-expect-error у CourseRequest нет поля title
  render: (row) => row.title,
};

export function InferredTable() {
  return (
    <Table
      rows={courses}
      getRowKey={(row) => row.id}
      columns={[
        { id: "title", title: "Название", render: (row) => row.title },
        // @ts-expect-error тип строки выведен из rows как Course, поля status нет
        { id: "x", title: "X", render: (row) => row.status },
      ]}
    />
  );
}
