# Task 10 — каталог курсов

Итоговая сборка прошлых задач: JSON приходит как `unknown`, проверяется `parseCourses`,
выводится в дженерик-таблице `Table<T>` и редактируется формой с черновиком.

## Что внутри

- `fixtures.ts` — три источника данных: `courses.json` (валидный), `empty-courses.json`
  (пустой массив) и `invalid-courses.json` (повреждённый). Все типизированы как `unknown`.
- `parseCourses.ts` — `parseCourses(input: unknown): ParseResult`:
  - проверяет каждое поле и уникальность `id`;
  - на ошибке возвращает путь (`$[0].title`) и сообщение.
- `app.typecheck.tsx` — проверки через `@ts-expect-error`: `unknown` нельзя передать в
  `CourseTable` (TS2322), `result.data` недоступен без проверки `result.ok` (TS2339).
- `Table.tsx` — дженерик `Table<T>` с `Column<T>`, `getRowKey` и `emptyText`.
- `CourseTable` — колонки курса и кнопка «Редактировать».
- `CourseForm` + `courseDraft.ts`:
  - строковый `CourseDraft`;
  - `validateDraft` → `DraftResult`;
  - в `onSubmit` уходят `CourseFormValues` с `seats: number`.
- `App`:
  - переключает источник и сбрасывает выбор;
  - при сохранении обновляет курс и увеличивает `version`;
  - для повреждённых данных показывает ошибку загрузки.

## Что проверяем

| Действие | Ожидание |
| --- | --- |
| Источник `courses.json` | 4 курса в таблице |
| Источник `empty-courses.json` | «Курсов нет» |
| Источник `invalid-courses.json` | Ошибка `$[0].title`, таблицы нет |
| Сохранить правку курса | Таблица обновилась, `version` +1 |
| Неверные значения в форме | Ошибки под полями, введённое осталось |
| Смена источника во время редактирования | Форма закрывается |

## Запуск

```bash
npm install
npm run dev
```
