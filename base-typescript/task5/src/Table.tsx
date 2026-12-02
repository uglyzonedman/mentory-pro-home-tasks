import type { ReactNode } from "react";

export interface Column<T> {
  id: string;
  title: string;
  render: (row: T) => ReactNode;
}

export interface TableProps<T> {
  rows: readonly T[];
  getRowKey: (row: T) => string;
  columns: readonly Column<T>[];
  emptyText?: string;
}

export function Table<T>({
  rows,
  getRowKey,
  columns,
  emptyText = "Нет данных",
}: TableProps<T>) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.id}>{col.title}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td className="table__empty" colSpan={columns.length}>
                {emptyText}
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={getRowKey(row)}>
                {columns.map((col) => (
                  <td key={col.id}>{col.render(row)}</td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
