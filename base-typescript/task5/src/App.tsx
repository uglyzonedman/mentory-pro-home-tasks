import { useState } from "react";
import { Table, type Column } from "./Table";
import { requests, type CourseRequest } from "./requests";
import type { Course } from "./types";
import { courses } from "./consts/courses";

const courseColumns: Column<Course>[] = [
  { id: "title", title: "Название", render: (row) => row.title },
  { id: "category", title: "Категория", render: (row) => row.category },
  {
    id: "seats",
    title: "Места",
    render: (row) => (row.seats === 0 ? "нет мест" : row.seats),
  },
  {
    id: "note",
    title: "Заметка",
    render: (row) => <input aria-label={`Заметка: ${row.title}`} />,
  },
];

const requestColumns: Column<CourseRequest>[] = [
  { id: "id", title: "Заявка", render: (row) => row.id },
  { id: "status", title: "Статус", render: (row) => row.status },
];

export default function App() {
  const [courseRows, setCourseRows] = useState<Course[]>(courses);

  return (
    <main>
      <h1>
        <code>{"Table<T>"}</code>
      </h1>

      <section className="block">
        <div className="block__head">
          <h2 className="block__title">Курсы</h2>
          <button onClick={() => setCourseRows((prev) => [...prev].reverse())}>
            Переставить строки
          </button>
        </div>
        <Table
          rows={courseRows}
          getRowKey={(row) => row.id}
          columns={courseColumns}
        />
      </section>

      <section className="block">
        <h2 className="block__title">Заявки</h2>
        <Table
          rows={requests}
          getRowKey={(row) => row.id}
          columns={requestColumns}
        />
      </section>

      <section className="block">
        <h2 className="block__title">Пустая таблица</h2>
        <Table
          rows={[]}
          getRowKey={(row: CourseRequest) => row.id}
          columns={requestColumns}
          emptyText="Заявок пока нет"
        />
      </section>
    </main>
  );
}
