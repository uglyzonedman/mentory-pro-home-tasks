# Task 8 — проверка JSON

Импортированный JSON считается `unknown`: в `Course[]` он превращается только после
проверки `parseCourses`, без приведения через `as`.

## Что внутри

- `types.ts` — `Category` (`"frontend" | "fullstack" | "quality"`) и `Course`.
- `parseCourses.ts` — `parseCourses(input: unknown): ParseResult`, где
  `ParseResult = { ok: true; data: Course[] } | { ok: false; error: ValidationError }`.
  - Проверяет массив и каждое поле курса.
  - На первой ошибке возвращает путь (`$[0].title`) и понятное сообщение
    с описанием полученного значения.
- `parseCourses.typecheck.ts` — проверки через `@ts-expect-error`: `unknown` нельзя присвоить
  в `Course[]`, а `result.data` недоступен, пока не проверен `result.ok`.
- `CourseSource` — показывает список курсов или ошибку валидации.
- `App` — два источника: `courses.json` и `invalid-courses.json`.

## Что проверяем

| Источник | Ожидание |
| --- | --- |
| `courses.json` | 4 курса |
| `invalid-courses.json` | Ошибка `$[0].title`: title должен быть непустой строкой, получено: null |

## Запуск

```bash
npm install
npm run dev
```
