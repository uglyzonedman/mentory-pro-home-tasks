# Task 6 — utility types для правки курса

`applyEdit` применяет правку к курсу и возвращает новый объект. Что можно менять,
описано типами: через edit доступны только `title` и `seats`, `id` и `version` — нет.

## Что внутри

- `courseEdit.ts` — `CourseEdit = Partial<Pick<Course, "title" | "seats">>`,
  `CoursePreview = Pick<Course, "id" | "title">`, `applyEdit(course: Readonly<Course>, edit)`
  и `toPreview`. `seats: 0` сохраняется — пустые поля проверяются через `??`.
- `courseEdit.typecheck.ts` — проверки через `@ts-expect-error`: нельзя передать `id`,
  `version`, `category`, `seats` строкой, читать `seats` у `CoursePreview` и мутировать
  `Readonly`-вход.
- `App` — исходный курс, результаты `applyEdit` и `toPreview`, список рантайм-проверок.

## Что проверяем

| Проверка | Ожидание |
| --- | --- |
| Исходный курс после `applyEdit` | Не изменился, вернулся новый объект |
| `applyEdit(original, { seats: 0 })` | `seats === 0`, а не старое значение |
| `id` и `version` | Остались прежними |
| Объект с лишними `id` / `version` из переменной | Лишние поля игнорируются |

## Запуск

```bash
npm install
npm run dev
```
