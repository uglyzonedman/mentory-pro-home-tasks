# Task 5 — дженерик-компонент Table

Компонент `Table<T>` рисует любые строки: тип `T` выводится из `rows`, и колонки
получают в `render` строку именно этого типа.

## Что внутри

- `Table.tsx` — `Column<T>` (`id`, `title`, `render: (row: T) => ReactNode`) и
  `TableProps<T>` (`rows`, `getRowKey`, `columns`, `emptyText`).
- `requests.ts` — `RequestStatus` (`"new" | "approved" | "rejected"`) и заявки `CourseRequest`.
- `Table.typecheck.tsx` — проверки через `@ts-expect-error`: у `Course` нет `status`,
  у `CourseRequest` нет `title`, тип строки в инлайн-колонках выводится из `rows`.
- `App` — таблица курсов с полем «Заметка» и кнопкой перестановки строк, таблица заявок
  и пустая таблица с `emptyText`.

## Что проверяем

| Проверка | Ожидание |
| --- | --- |
| Ввести заметку и нажать «Переставить строки» | Заметка уезжает вместе со своей строкой (ключ — `getRowKey`) |
| `seats === 0` | «нет мест» |
| `rows=[]` | «Заявок пока нет» на всю ширину таблицы |

## Запуск

```bash
npm install
npm run dev
```
