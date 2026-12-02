import { Table, type Column } from "./Table";
import type { Course } from "./types";

type Props = {
  courses: readonly Course[];
  selectedId: string | null;
  onSelect: (id: string) => void;
};

export function CourseTable({ courses, selectedId, onSelect }: Props) {
  const columns: Column<Course>[] = [
    { id: "title", title: "Название", render: (c) => c.title },
    { id: "category", title: "Категория", render: (c) => c.category },
    { id: "seats", title: "Места", render: (c) => c.seats },
    { id: "version", title: "Версия", render: (c) => c.version },
    {
      id: "actions",
      title: "Действия",
      render: (c) => (
        <button
          type="button"
          onClick={() => onSelect(c.id)}
          disabled={c.id === selectedId}
        >
          {c.id === selectedId ? "Редактируется" : "Редактировать"}
        </button>
      ),
    },
  ];

  return (
    <Table
      rows={courses}
      getRowKey={(c) => c.id}
      columns={columns}
      emptyText="Курсов нет"
    />
  );
}
